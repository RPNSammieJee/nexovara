PASSWORD = "correct-horse-battery"


def register_and_login(client, email="a@example.com"):
    client.post(
        "/auth/register",
        json={"email": email, "full_name": "Test User", "password": PASSWORD},
    )
    response = client.post("/auth/login", data={"username": email, "password": PASSWORD})
    return {"Authorization": f"Bearer {response.json()['access_token']}"}


def test_health(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_register_login_and_me(client):
    headers = register_and_login(client)
    response = client.get("/auth/me", headers=headers)
    assert response.status_code == 200
    assert response.json()["email"] == "a@example.com"
    assert "password" not in response.text


def test_duplicate_email_is_rejected(client):
    register_and_login(client)
    response = client.post(
        "/auth/register",
        json={"email": "A@example.com", "full_name": "Again", "password": PASSWORD},
    )
    assert response.status_code == 409


def test_wrong_password_is_rejected(client):
    register_and_login(client)
    response = client.post(
        "/auth/login", data={"username": "a@example.com", "password": "wrong-password"}
    )
    assert response.status_code == 401


def test_short_password_is_rejected(client):
    response = client.post(
        "/auth/register",
        json={"email": "b@example.com", "full_name": "B", "password": "short"},
    )
    assert response.status_code == 422


def test_projects_require_login(client):
    assert client.get("/projects").status_code == 401
    assert client.get("/auth/me", headers={"Authorization": "Bearer garbage"}).status_code == 401


def test_project_crud(client):
    headers = register_and_login(client)
    created = client.post(
        "/projects", json={"name": "AI in Education", "status": "active"}, headers=headers
    )
    assert created.status_code == 201
    project_id = created.json()["id"]

    listed = client.get("/projects", headers=headers)
    assert [p["name"] for p in listed.json()] == ["AI in Education"]

    updated = client.patch(f"/projects/{project_id}", json={"status": "planning"}, headers=headers)
    assert updated.json()["status"] == "planning"
    assert updated.json()["name"] == "AI in Education"

    assert client.delete(f"/projects/{project_id}", headers=headers).status_code == 204
    assert client.get(f"/projects/{project_id}", headers=headers).status_code == 404


def test_users_cannot_see_each_others_projects(client):
    alice = register_and_login(client, "alice@example.com")
    bob = register_and_login(client, "bob@example.com")
    project_id = client.post("/projects", json={"name": "Alice only"}, headers=alice).json()["id"]

    assert client.get("/projects", headers=bob).json() == []
    assert client.get(f"/projects/{project_id}", headers=bob).status_code == 404
    assert client.delete(f"/projects/{project_id}", headers=bob).status_code == 404