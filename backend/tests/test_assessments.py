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


def test_assessments_require_auth(client: TestClient) -> None:
    payload = {
        "subject_id": "digital-logic",
        "topic_id": "logic-gates",
        "assessment_type": "pre",
        "total_questions": 4,
        "correct_answers": 2,
    }
    assert client.post("/api/v1/assessments/attempts", json=payload).status_code == 401
    assert client.get("/api/v1/assessments/attempts/me").status_code == 401
    assert client.get("/api/v1/assessments/attempts/me/summary").status_code == 401


def test_create_pre_and_post_attempts_server_score(client: TestClient) -> None:
    headers = _auth_headers(client, "score@example.com")

    pre = client.post(
        "/api/v1/assessments/attempts",
        headers=headers,
        json={
            "subject_id": "digital-logic",
            "topic_id": "logic-gates",
            "assessment_type": "pre",
            "total_questions": 3,
            "correct_answers": 1,
        },
    )
    assert pre.status_code == 201
    assert pre.json()["score_percentage"] == 33.33
    assert pre.json()["assessment_type"] == "pre"

    post = client.post(
        "/api/v1/assessments/attempts",
        headers=headers,
        json={
            "subject_id": "digital-logic",
            "topic_id": "logic-gates",
            "assessment_type": "post",
            "total_questions": 4,
            "correct_answers": 3,
        },
    )
    assert post.status_code == 201
    assert post.json()["score_percentage"] == 75.0
    assert post.json()["assessment_type"] == "post"


def test_assessment_validation_rejects_bad_inputs(client: TestClient) -> None:
    headers = _auth_headers(client, "bad@example.com")

    # total_questions <= 0
    assert (
        client.post(
            "/api/v1/assessments/attempts",
            headers=headers,
            json={
                "subject_id": "databases",
                "topic_id": "normalization-fds",
                "assessment_type": "pre",
                "total_questions": 0,
                "correct_answers": 0,
            },
        ).status_code
        == 422
    )

    # correct_answers > total_questions
    assert (
        client.post(
            "/api/v1/assessments/attempts",
            headers=headers,
            json={
                "subject_id": "databases",
                "topic_id": "normalization-fds",
                "assessment_type": "post",
                "total_questions": 4,
                "correct_answers": 5,
            },
        ).status_code
        == 422
    )

    # forbidden client-supplied user_id / score_percentage
    assert (
        client.post(
            "/api/v1/assessments/attempts",
            headers=headers,
            json={
                "subject_id": "databases",
                "topic_id": "normalization-fds",
                "assessment_type": "post",
                "total_questions": 4,
                "correct_answers": 2,
                "user_id": "00000000-0000-0000-0000-000000000000",
            },
        ).status_code
        == 422
    )


def test_assessment_history_filtering_pagination_and_isolation(client: TestClient) -> None:
    user_a = _auth_headers(client, "aa@example.com")
    user_b = _auth_headers(client, "bb@example.com")

    attempts = [
        ("digital-logic", "logic-gates", "pre", 4, 2),
        ("digital-logic", "logic-gates", "post", 4, 4),
        ("databases", "sql-database-queries", "pre", 3, 1),
        ("databases", "sql-database-queries", "post", 4, 3),
    ]
    for subj, topic, atype, total, correct in attempts:
        client.post(
            "/api/v1/assessments/attempts",
            headers=user_a,
            json={
                "subject_id": subj,
                "topic_id": topic,
                "assessment_type": atype,
                "total_questions": total,
                "correct_answers": correct,
            },
        )

    # Other user sees nothing
    assert client.get("/api/v1/assessments/attempts/me", headers=user_b).json()["total"] == 0

    # Pagination check
    page1 = client.get("/api/v1/assessments/attempts/me?limit=2&offset=0", headers=user_a).json()
    assert page1["total"] == 4
    assert len(page1["items"]) == 2
    assert page1["limit"] == 2 and page1["offset"] == 0

    page2 = client.get("/api/v1/assessments/attempts/me?limit=2&offset=2", headers=user_a).json()
    assert len(page2["items"]) == 2
    page1_ids = {item["id"] for item in page1["items"]}
    page2_ids = {item["id"] for item in page2["items"]}
    assert page1_ids.isdisjoint(page2_ids)

    # Filtering check
    filtered = client.get(
        "/api/v1/assessments/attempts/me?subject_id=databases&assessment_type=post",
        headers=user_a,
    ).json()
    assert filtered["total"] == 1
    assert filtered["items"][0]["topic_id"] == "sql-database-queries"

    # Summary check: scores are 50, 100, 33.33, 75 -> avg = 64.58
    summary = client.get("/api/v1/assessments/attempts/me/summary", headers=user_a).json()
    assert summary["total_attempts"] == 4
    assert summary["pre_attempts"] == 2
    assert summary["post_attempts"] == 2
    assert summary["average_score_percentage"] == 64.58
    assert summary["best_score_percentage"] == 100.0
