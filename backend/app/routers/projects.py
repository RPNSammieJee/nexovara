from fastapi import APIRouter, HTTPException, Response
from sqlalchemy import select, update

from ..deps import CurrentUser, DbSession
from ..models import Project, User, Document
from ..schemas import ProjectCreate, ProjectRead, ProjectUpdate

router = APIRouter(prefix="/projects", tags=["projects"])


def _get_owned(db: DbSession, user: User, project_id: int) -> Project:
    project = db.get(Project, project_id)
    # Same 404 whether it is missing or belongs to someone else, so ids cannot be probed.
    if project is None or project.owner_id != user.id:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@router.get("", response_model=list[ProjectRead])
def list_projects(db: DbSession, user: CurrentUser) -> list[Project]:
    stmt = select(Project).where(Project.owner_id == user.id).order_by(Project.updated_at.desc())
    return list(db.scalars(stmt))


@router.post("", response_model=ProjectRead, status_code=201)
def create_project(payload: ProjectCreate, db: DbSession, user: CurrentUser) -> Project:
    project = Project(owner_id=user.id, **payload.model_dump())
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.get("/{project_id}", response_model=ProjectRead)
def get_project(project_id: int, db: DbSession, user: CurrentUser) -> Project:
    return _get_owned(db, user, project_id)


@router.patch("/{project_id}", response_model=ProjectRead)
def update_project(
    project_id: int, payload: ProjectUpdate, db: DbSession, user: CurrentUser
) -> Project:
    project = _get_owned(db, user, project_id)
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


@router.delete("/{project_id}", status_code=204)
def delete_project(project_id: int, db: DbSession, user: CurrentUser) -> Response:
    project = _get_owned(db, user, project_id)
    db.execute(update(Document).where(Document.project_id == project.id).values(project_id=None))
    db.delete(project)
    db.commit()
    return Response(status_code=204)