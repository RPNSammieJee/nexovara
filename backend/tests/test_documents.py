import pymupdf
import pytest

from app.core.config import settings
from app.services.chunking import chunk_text

PASSWORD = "correct-horse-battery"


@pytest.fixture(autouse=True)
def storage(tmp_path, monkeypatch):
    """Uploaded files go to a temp folder, never into your real storage/."""
    monkeypatch.setattr(settings, "storage_dir", str(tmp_path))
    return tmp_path


def register_and_login(client, email="a@example.com"):
    client.post(
        "/auth/register",
        json={"email": email, "full_name": "Test User", "password": PASSWORD},
    )
    response = client.post("/auth/login", data={"username": email, "password": PASSWORD})
    return {"Authorization": f"Bearer {response.json()['access_token']}"}


def make_pdf(pages: list[str]) -> bytes:
    doc = pymupdf.open()
    for text in pages:
        page = doc.new_page()
        y = 72
        for line in text.split("\n") if text else []:
            page.insert_text((72, y), line, fontsize=11)
            y += 16
    data = doc.tobytes()
    doc.close()
    return data


def upload(client, headers, content, name="report.pdf", **extra):
    return client.post(
        "/documents",
        files={"file": (name, content, "application/pdf")},
        headers=headers,
        **extra,
    )


def test_upload_and_list(client):
    headers = register_and_login(client)
    response = upload(client, headers, make_pdf(["Alpha research text"]))
    assert response.status_code == 201
    body = response.json()
    assert body["filename"] == "report.pdf"
    assert body["page_count"] == 1
    assert body["chunk_count"] == 1
    assert body["status"] == "indexed"
    listed = client.get("/documents", headers=headers).json()
    assert [d["id"] for d in listed] == [body["id"]]


def test_chunks_keep_page_numbers(client):
    headers = register_and_login(client)
    pdf = make_pdf(["Alpha page one\nsecond line", "Beta page two"])
    document_id = upload(client, headers, pdf).json()["id"]
    chunks = client.get(f"/documents/{document_id}/chunks", headers=headers).json()
    assert [c["page_number"] for c in chunks] == [1, 2]
    assert [c["chunk_index"] for c in chunks] == [0, 1]
    assert "Alpha page one second line" in chunks[0]["text"]
    assert "Beta page two" in chunks[1]["text"]


def test_rejects_wrong_extension(client):
    headers = register_and_login(client)
    response = upload(client, headers, make_pdf(["text"]), name="notes.txt")
    assert response.status_code == 415


def test_rejects_fake_pdf(client):
    headers = register_and_login(client)
    response = upload(client, headers, b"this is plain text, not a pdf", name="fake.pdf")
    assert response.status_code == 415


def test_rejects_oversized_file(client, monkeypatch):
    monkeypatch.setattr(settings, "max_upload_mb", 1)
    headers = register_and_login(client)
    big = b"%PDF-" + b"0" * (1024 * 1024 + 10)
    assert upload(client, headers, big, name="big.pdf").status_code == 413


def test_rejects_pdf_without_text(client):
    headers = register_and_login(client)
    response = upload(client, headers, make_pdf([""]), name="blank.pdf")
    assert response.status_code == 422
    assert client.get("/documents", headers=headers).json() == []


def test_documents_require_login(client):
    assert client.get("/documents").status_code == 401
    response = client.post(
        "/documents", files={"file": ("a.pdf", make_pdf(["x"]), "application/pdf")}
    )
    assert response.status_code == 401


def test_users_cannot_access_each_others_documents(client):
    alice = register_and_login(client, "alice@example.com")
    bob = register_and_login(client, "bob@example.com")
    document_id = upload(client, alice, make_pdf(["Alice only"])).json()["id"]

    assert client.get("/documents", headers=bob).json() == []
    assert client.get(f"/documents/{document_id}", headers=bob).status_code == 404
    assert client.get(f"/documents/{document_id}/chunks", headers=bob).status_code == 404
    assert client.delete(f"/documents/{document_id}", headers=bob).status_code == 404


def test_upload_to_someone_elses_project_is_rejected(client):
    alice = register_and_login(client, "alice@example.com")
    bob = register_and_login(client, "bob@example.com")
    project_id = client.post("/projects", json={"name": "Alice's"}, headers=alice).json()["id"]
    response = upload(
        client, bob, make_pdf(["text"]), data={"project_id": str(project_id)}
    )
    assert response.status_code == 404


def test_delete_removes_document_and_file(client, storage):
    headers = register_and_login(client)
    document_id = upload(client, headers, make_pdf(["Some text"])).json()["id"]
    assert len(list(storage.rglob("*.pdf"))) == 1

    assert client.delete(f"/documents/{document_id}", headers=headers).status_code == 204
    assert client.get(f"/documents/{document_id}", headers=headers).status_code == 404
    assert list(storage.rglob("*.pdf")) == []


def test_chunk_text_respects_size_and_overlap():
    words = [f"w{i}" for i in range(500)]
    chunks = chunk_text(" ".join(words), size=200, overlap=40)
    assert len(chunks) > 1
    assert all(len(c) <= 200 for c in chunks)
    # No word is ever cut in half, and nothing is lost.
    assert all(set(c.split()) <= set(words) for c in chunks)
    assert set(" ".join(chunks).split()) == set(words)
    # Neighbouring chunks share some words.
    assert set(chunks[0].split()) & set(chunks[1].split())


def test_chunk_text_empty():
    assert chunk_text("") == []
    assert chunk_text("   \n\t ") == []