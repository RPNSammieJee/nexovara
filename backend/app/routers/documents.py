from pathlib import Path
from typing import Annotated
from uuid import uuid4

from fastapi import APIRouter, Form, HTTPException, Query, Response, UploadFile
from sqlalchemy import select

from ..core.config import settings
from ..deps import CurrentUser, DbSession
from ..models import Chunk, Document, Project, User
from ..schemas import ChunkRead, DocumentRead
from ..services.chunking import build_chunks
from ..services.pdf import PdfError, extract_pages

router = APIRouter(prefix="/documents", tags=["documents"])


def _get_owned(db: DbSession, user: User, document_id: int) -> Document:
    document = db.get(Document, document_id)
    # Same 404 for "missing" and "not yours", so ids cannot be probed.
    if document is None or document.owner_id != user.id:
        raise HTTPException(status_code=404, detail="Document not found")
    return document


def _file_path(document: Document) -> Path:
    return Path(settings.storage_dir) / str(document.owner_id) / document.stored_name


@router.post("", response_model=DocumentRead, status_code=201)
def upload_document(
    file: UploadFile,
    db: DbSession,
    user: CurrentUser,
    project_id: Annotated[int | None, Form()] = None,
) -> Document:
    if project_id is not None:
        project = db.get(Project, project_id)
        if project is None or project.owner_id != user.id:
            raise HTTPException(status_code=404, detail="Project not found")

    # The filename is only a label. Strip any folder part the client sent.
    name = (file.filename or "").replace("\\", "/").rsplit("/", 1)[-1].strip()[:255]
    if not name.lower().endswith(".pdf"):
        raise HTTPException(status_code=415, detail="Only PDF files are supported.")

    # Read at most one byte over the limit, so a huge upload never fills memory.
    max_bytes = settings.max_upload_mb * 1024 * 1024
    data = file.file.read(max_bytes + 1)
    if len(data) > max_bytes:
        raise HTTPException(
            status_code=413, detail=f"File is larger than {settings.max_upload_mb} MB."
        )
    # Check the real content, not the extension or the content-type header.
    if not data.startswith(b"%PDF-"):
        raise HTTPException(status_code=415, detail="The file content is not a PDF.")

    try:
        pages = extract_pages(data, settings.max_pdf_pages)
    except PdfError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    chunks = build_chunks(pages)
    if not chunks:
        raise HTTPException(
            status_code=422,
            detail="No text found in this PDF. Scanned documents need OCR, which is not supported yet.",
        )

    stored_name = f"{uuid4().hex}.pdf"
    folder = Path(settings.storage_dir) / str(user.id)
    folder.mkdir(parents=True, exist_ok=True)
    path = folder / stored_name
    path.write_bytes(data)

    document = Document(
        owner_id=user.id,
        project_id=project_id,
        filename=name,
        stored_name=stored_name,
        size_bytes=len(data),
        page_count=len(pages),
        chunk_count=len(chunks),
        status="indexed",
        chunks=[
            Chunk(chunk_index=i, page_number=page, text=text)
            for i, (page, text) in enumerate(chunks)
        ],
    )
    try:
        db.add(document)
        db.commit()
    except Exception:
        path.unlink(missing_ok=True)  # do not leave an orphan file behind
        raise
    db.refresh(document)
    return document


@router.get("", response_model=list[DocumentRead])
def list_documents(
    db: DbSession, user: CurrentUser, project_id: int | None = None
) -> list[Document]:
    stmt = select(Document).where(Document.owner_id == user.id)
    if project_id is not None:
        stmt = stmt.where(Document.project_id == project_id)
    return list(db.scalars(stmt.order_by(Document.created_at.desc())))


@router.get("/{document_id}", response_model=DocumentRead)
def get_document(document_id: int, db: DbSession, user: CurrentUser) -> Document:
    return _get_owned(db, user, document_id)


@router.get("/{document_id}/chunks", response_model=list[ChunkRead])
def list_chunks(
    document_id: int,
    db: DbSession,
    user: CurrentUser,
    limit: Annotated[int, Query(ge=1, le=200)] = 50,
    offset: Annotated[int, Query(ge=0)] = 0,
) -> list[Chunk]:
    document = _get_owned(db, user, document_id)
    stmt = (
        select(Chunk)
        .where(Chunk.document_id == document.id)
        .order_by(Chunk.chunk_index)
        .limit(limit)
        .offset(offset)
    )
    return list(db.scalars(stmt))


@router.delete("/{document_id}", status_code=204)
def delete_document(document_id: int, db: DbSession, user: CurrentUser) -> Response:
    document = _get_owned(db, user, document_id)
    path = _file_path(document)
    db.delete(document)  # chunks are deleted with it
    db.commit()
    path.unlink(missing_ok=True)
    return Response(status_code=204)