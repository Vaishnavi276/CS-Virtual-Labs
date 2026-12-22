from fastapi.testclient import TestClient


def _auth_headers(client: TestClient, email: str, full_name: str = "Student") -> dict[str, str]:
    client.post(
        "/api/v1/auth/register",
        json={"full_name": full_name, "email": email, "password": "StrongPassword123!"},
    )
    token = client.post(
        "/api/v1/auth/login",
        data={"username": email, "password": "StrongPassword123!"},
    ).json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_progress_requires_authentication(client: TestClient) -> None:
    assert client.put("/api/v1/progress/digital-logic/logic-gates").status_code == 401
    assert client.get("/api/v1/progress/me").status_code == 401
    assert client.get("/api/v1/progress/me/summary").status_code == 401


def test_mark_topic_completed_and_idempotency(client: TestClient) -> None:
    headers = _auth_headers(client, "asha@example.com")

    first = client.put("/api/v1/progress/digital-logic/logic-gates", headers=headers)
    assert first.status_code == 200
    body1 = first.json()
    assert body1["subject_id"] == "digital-logic"
    assert body1["topic_id"] == "logic-gates"
    assert body1["is_completed"] is True
    assert body1["completed_at"] is not None

    # Repeated completion stays idempotent and keeps the same record/timestamp
    second = client.put(
        "/api/v1/progress/digital-logic/logic-gates",
        headers=headers,
        json={"is_completed": True},
    )
    assert second.status_code == 200
    body2 = second.json()
    assert body2["id"] == body1["id"]
    assert body2["completed_at"] == body1["completed_at"]

    listed = client.get("/api/v1/progress/me", headers=headers).json()
    assert len(listed) == 1


def test_progress_filter_and_summary(client: TestClient) -> None:
    headers = _auth_headers(client, "filter@example.com")
    client.put("/api/v1/progress/digital-logic/logic-gates", headers=headers)
    client.put("/api/v1/progress/digital-logic/sequential-circuits", headers=headers)
    client.put("/api/v1/progress/databases/normalization-fds", headers=headers)

    dl_only = client.get("/api/v1/progress/me?subject_id=digital-logic", headers=headers).json()
    assert len(dl_only) == 2
    assert all(row["subject_id"] == "digital-logic" for row in dl_only)

    summary = client.get("/api/v1/progress/me/summary", headers=headers).json()
    assert summary["total_subjects"] == 10
    assert summary["total_topics"] == 68
    assert summary["completed_topics"] == 3
    assert summary["remaining_topics"] == 65
    assert summary["overall_progress_percentage"] == round((3 / 68) * 100, 2)
    assert len(summary["by_subject"]) == 2


def test_progress_user_isolation(client: TestClient) -> None:
    user_a = _auth_headers(client, "usera@example.com", "User A")
    user_b = _auth_headers(client, "userb@example.com", "User B")

    client.put("/api/v1/progress/computer-networks/data-link-layer", headers=user_a)

    assert len(client.get("/api/v1/progress/me", headers=user_a).json()) == 1
    assert client.get("/api/v1/progress/me", headers=user_b).json() == []
    assert client.get("/api/v1/progress/me/summary", headers=user_b).json()["completed_topics"] == 0


def test_progress_rejects_extra_user_id_field(client: TestClient) -> None:
    headers = _auth_headers(client, "inject@example.com")
    resp = client.put(
        "/api/v1/progress/digital-logic/logic-gates",
        headers=headers,
        json={"is_completed": True, "user_id": "00000000-0000-0000-0000-000000000000"},
    )
    assert resp.status_code == 422


def test_progress_invalid_slug_rejected(client: TestClient) -> None:
    headers = _auth_headers(client, "slug@example.com")
    resp = client.put("/api/v1/progress/invalid$subject/logic-gates", headers=headers)
    assert resp.status_code == 422
