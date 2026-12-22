"""Initial schema for users, topic_progress, and assessment_attempts.

Revision ID: 0001_initial_schema
Revises:
Create Date: 2026-12-22
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0001_initial_schema"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "users",
        sa.Column("id", sa.Uuid(as_uuid=True), primary_key=True, nullable=False),
        sa.Column("full_name", sa.String(length=120), nullable=False),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("hashed_password", sa.String(length=255), nullable=False),
        sa.Column("is_active", sa.Boolean(), server_default=sa.text("true"), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("email", name="uq_users_email"),
    )
    op.create_index("ix_users_email", "users", ["email"], unique=True)

    op.create_table(
        "topic_progress",
        sa.Column("id", sa.Uuid(as_uuid=True), primary_key=True, nullable=False),
        sa.Column("user_id", sa.Uuid(as_uuid=True), nullable=False),
        sa.Column("subject_id", sa.String(length=80), nullable=False),
        sa.Column("topic_id", sa.String(length=120), nullable=False),
        sa.Column("is_completed", sa.Boolean(), server_default=sa.text("false"), nullable=False),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.UniqueConstraint(
            "user_id",
            "subject_id",
            "topic_id",
            name="uq_topic_progress_user_subject_topic",
        ),
    )
    op.create_index("ix_topic_progress_user_id", "topic_progress", ["user_id"], unique=False)
    op.create_index(
        "ix_topic_progress_subject_topic",
        "topic_progress",
        ["subject_id", "topic_id"],
        unique=False,
    )

    op.create_table(
        "assessment_attempts",
        sa.Column("id", sa.Uuid(as_uuid=True), primary_key=True, nullable=False),
        sa.Column("user_id", sa.Uuid(as_uuid=True), nullable=False),
        sa.Column("subject_id", sa.String(length=80), nullable=False),
        sa.Column("topic_id", sa.String(length=120), nullable=False),
        sa.Column("assessment_type", sa.String(length=10), nullable=False),
        sa.Column("total_questions", sa.Integer(), nullable=False),
        sa.Column("correct_answers", sa.Integer(), nullable=False),
        sa.Column("score_percentage", sa.Numeric(precision=5, scale=2), nullable=False),
        sa.Column("attempted_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint(
            "assessment_type IN ('pre', 'post')",
            name="ck_assessment_attempts_type",
        ),
        sa.CheckConstraint(
            "total_questions > 0",
            name="ck_assessment_attempts_total_positive",
        ),
        sa.CheckConstraint(
            "correct_answers >= 0 AND correct_answers <= total_questions",
            name="ck_assessment_attempts_correct_bounds",
        ),
        sa.CheckConstraint(
            "score_percentage >= 0 AND score_percentage <= 100",
            name="ck_assessment_attempts_score_bounds",
        ),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
    )
    op.create_index("ix_assessment_attempts_user_id", "assessment_attempts", ["user_id"], unique=False)
    op.create_index("ix_assessment_attempts_attempted_at", "assessment_attempts", ["attempted_at"], unique=False)
    op.create_index(
        "ix_assessment_attempts_user_topic_type",
        "assessment_attempts",
        ["user_id", "subject_id", "topic_id", "assessment_type"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index("ix_assessment_attempts_user_topic_type", table_name="assessment_attempts")
    op.drop_index("ix_assessment_attempts_attempted_at", table_name="assessment_attempts")
    op.drop_index("ix_assessment_attempts_user_id", table_name="assessment_attempts")
    op.drop_table("assessment_attempts")

    op.drop_index("ix_topic_progress_subject_topic", table_name="topic_progress")
    op.drop_index("ix_topic_progress_user_id", table_name="topic_progress")
    op.drop_table("topic_progress")

    op.drop_index("ix_users_email", table_name="users")
    op.drop_table("users")
