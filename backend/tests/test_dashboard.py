from fastapi.testclient import TestClient


def _auth_headers(client: TestClient, email: str) -> dict[str, str]:
    client.post(
        "/api/v1/auth/register",
        json={"full_name": "Student", "email": email, "password": "StrongPassword123!"},
    )
    token = client.post(
        "/api/v1/auth/login",
        data={"username": email, "password": "StrongPassword123!"},
    ).json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_dashboard_requires_auth(client: TestClient) -> None:
    assert client.get("/api/v1/dashboard/summary").status_code == 401


def test_dashboard_new_user_zero_activity(client: TestClient) -> None:
    headers = _auth_headers(client, "newbie@example.com")
    resp = client.get("/api/v1/dashboard/summary", headers=headers)
    assert resp.status_code == 200
    body = resp.json()
    assert body["total_subjects"] == 10
    assert body["total_topics"] == 68
    assert body["completed_topics"] == 0
    assert body["remaining_topics"] == 68
    assert body["overall_progress_percentage"] == 0.0
    assert body["total_assessment_attempts"] == 0
    assert body["pre_assessment_attempts"] == 0
    assert body["post_assessment_attempts"] == 0
    assert body["average_assessment_score"] == 0.0
    assert body["recently_completed_topics"] == []
    assert body["recent_assessment_attempts"] == []


def test_dashboard_activity_ordering_and_isolation(client: TestClient) -> None:
    user_a = _auth_headers(client, "dasha@example.com")
    user_b = _auth_headers(client, "dashb@example.com")

    # Complete 6 topics for user A (recent list should cap at 5, newest first)
    topic_pairs = [
        ("digital-logic", "logic-gates"),
        ("digital-logic", "sequential-circuits"),
        ("algorithms", "sorting"),
        ("databases", "normalization-fds"),
        ("operating-systems", "cpu-scheduling"),
        ("computer-networks", "data-link-layer"),
    ]
    for subj, topic in topic_pairs:
        client.put(f"/api/v1/progress/{subj}/{topic}", headers=user_a)

    # Record 3 attempts for user A
    for atype, total, correct in [("pre", 4, 2), ("post", 4, 4), ("post", 4, 3)]:
        client.post(
            "/api/v1/assessments/attempts",
            headers=user_a,
            json={
                "subject_id": "digital-logic",
                "topic_id": "logic-gates",
                "assessment_type": atype,
                "total_questions": total,
                "correct_answers": correct,
            },
        )

    dash_a = client.get("/api/v1/dashboard/summary", headers=user_a).json()
    assert dash_a["completed_topics"] == 6
    assert dash_a["remaining_topics"] == 62
    assert dash_a["overall_progress_percentage"] == round((6 / 68) * 100, 2)
    assert dash_a["total_assessment_attempts"] == 3
    assert dash_a["pre_assessment_attempts"] == 1
    assert dash_a["post_assessment_attempts"] == 2
    assert dash_a["average_assessment_score"] == 75.0
    assert len(dash_a["recently_completed_topics"]) == 5
    assert dash_a["recently_completed_topics"][0]["topic_id"] == "data-link-layer"
    assert len(dash_a["recent_assessment_attempts"]) == 3

    # User B remains completely isolated
    dash_b = client.get("/api/v1/dashboard/summary", headers=user_b).json()
    assert dash_b["completed_topics"] == 0
    assert dash_b["total_assessment_attempts"] == 0
