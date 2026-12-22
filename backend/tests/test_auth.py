from datetime import timedelta

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.security import create_access_token
from app.models.assessment_attempt import AssessmentAttempt
from app.models.topic_progress import TopicProgress
from app.models.user import User


def _register_user(
    client: TestClient,
    full_name: str = "Asha Rao",
    email: str = "asha@example.com",
    password: str = "StrongPass123!",
):
    return client.post(
        "/api/v1/auth/register",
        json={"full_name": full_name, "email": email, "password": password},
    )


def _login_user(client: TestClient, email: str, password: str):
    return client.post(
        "/api/v1/auth/login",
        data={"username": email, "password": password},
    )


def test_register_success_hashes_password(client: TestClient, db_session: Session) -> None:
    response = _register_user(client, email="  Asha@Example.COM  ")
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "asha@example.com"
    assert data["full_name"] == "Asha Rao"
    assert data["is_active"] is True
    assert "password" not in data
    assert "hashed_password" not in data

    stored = db_session.scalar(select(User).where(User.email == "asha@example.com"))
    assert stored is not None
    assert stored.hashed_password != "StrongPass123!"
    assert stored.hashed_password.startswith("$argon2")


def test_register_duplicate_email_rejected(client: TestClient) -> None:
    first = _register_user(client, email="student@example.com")
    assert first.status_code == 201

    duplicate = _register_user(client, email="STUDENT@example.com")
    assert duplicate.status_code == 409
    assert "already exists" in duplicate.json()["detail"].lower()


def test_register_validation_rejects_short_password(client: TestClient) -> None:
    response = _register_user(client, password="short")
    assert response.status_code == 422


def test_login_correct_password_returns_jwt(client: TestClient) -> None:
    _register_user(client)
    response = _login_user(client, "asha@example.com", "StrongPass123!")
    assert response.status_code == 200
    body = response.json()
    assert body["token_type"] == "bearer"
    assert body["expires_in"] > 0
    assert isinstance(body["access_token"], str) and len(body["access_token"]) > 20


def test_login_incorrect_password_rejected(client: TestClient) -> None:
    _register_user(client)
    response = _login_user(client, "asha@example.com", "WrongPassword99!")
    assert response.status_code == 401
    assert "incorrect" in response.json()["detail"].lower()


def test_login_unknown_email_rejected(client: TestClient) -> None:
    response = _login_user(client, "nobody@example.com", "StrongPass123!")
    assert response.status_code == 401


def test_protected_profile_endpoints(client: TestClient) -> None:
    _register_user(client)
    token = _login_user(client, "asha@example.com", "StrongPass123!").json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    me_auth = client.get("/api/v1/auth/me", headers=headers)
    assert me_auth.status_code == 200
    assert me_auth.json()["email"] == "asha@example.com"

    me_users = client.get("/api/v1/users/me", headers=headers)
    assert me_users.status_code == 200
    assert me_users.json()["id"] == me_auth.json()["id"]


def test_protected_endpoint_missing_token(client: TestClient) -> None:
    response = client.get("/api/v1/auth/me")
    assert response.status_code == 401


def test_protected_endpoint_invalid_jwt(client: TestClient) -> None:
    response = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": "Bearer not.a.valid.jwt.token"},
    )
    assert response.status_code == 401


def test_protected_endpoint_expired_jwt(client: TestClient) -> None:
    reg = _register_user(client).json()
    expired_token = create_access_token(
        subject=reg["id"],
        expires_delta=timedelta(seconds=-5),
    )
    response = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": f"Bearer {expired_token}"},
    )
    assert response.status_code == 401
    assert "expired" in response.json()["detail"].lower()


def test_topic_progress_unique_constraint(client: TestClient, db_session: Session) -> None:
    user_id = _register_user(client).json()["id"]
    from uuid import UUID

    uid = UUID(user_id)
    db_session.add(
        TopicProgress(user_id=uid, subject_id="digital-logic", topic_id="logic-gates", is_completed=True)
    )
    db_session.commit()

    db_session.add(
        TopicProgress(user_id=uid, subject_id="digital-logic", topic_id="logic-gates", is_completed=False)
    )
    with pytest.raises(IntegrityError):
        db_session.commit()
    db_session.rollback()


def test_assessment_attempt_type_constraint(client: TestClient, db_session: Session) -> None:
    from decimal import Decimal
    from uuid import UUID

    user_id = UUID(_register_user(client).json()["id"])
    db_session.add(
        AssessmentAttempt(
            user_id=user_id,
            subject_id="digital-logic",
            topic_id="logic-gates",
            assessment_type="invalid",
            total_questions=5,
            correct_answers=4,
            score_percentage=Decimal("80.00"),
        )
    )
    with pytest.raises(IntegrityError):
        db_session.commit()
    db_session.rollback()
