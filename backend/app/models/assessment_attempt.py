from datetime import datetime
from decimal import Decimal
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import CheckConstraint, DateTime, ForeignKey, Index, Integer, Numeric, String, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, utc_now

if TYPE_CHECKING:
    from app.models.user import User


class AssessmentAttempt(Base):
    __tablename__ = "assessment_attempts"
    __table_args__ = (
        CheckConstraint(
            "assessment_type IN ('pre', 'post')",
            name="ck_assessment_attempts_type",
        ),
        CheckConstraint(
            "total_questions > 0",
            name="ck_assessment_attempts_total_positive",
        ),
        CheckConstraint(
            "correct_answers >= 0 AND correct_answers <= total_questions",
            name="ck_assessment_attempts_correct_bounds",
        ),
        CheckConstraint(
            "score_percentage >= 0 AND score_percentage <= 100",
            name="ck_assessment_attempts_score_bounds",
        ),
        Index(
            "ix_assessment_attempts_user_topic_type",
            "user_id",
            "subject_id",
            "topic_id",
            "assessment_type",
        ),
    )

    id: Mapped[UUID] = mapped_column(Uuid(as_uuid=True), primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(
        Uuid(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    subject_id: Mapped[str] = mapped_column(String(80), nullable=False)
    topic_id: Mapped[str] = mapped_column(String(120), nullable=False)
    assessment_type: Mapped[str] = mapped_column(String(10), nullable=False)
    total_questions: Mapped[int] = mapped_column(Integer, nullable=False)
    correct_answers: Mapped[int] = mapped_column(Integer, nullable=False)
    score_percentage: Mapped[Decimal] = mapped_column(Numeric(5, 2), nullable=False)
    attempted_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        index=True,
        nullable=False,
    )

    user: Mapped["User"] = relationship(back_populates="assessment_attempts")
