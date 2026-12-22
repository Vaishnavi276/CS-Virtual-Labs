from datetime import datetime
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import Boolean, DateTime, ForeignKey, Index, String, UniqueConstraint, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.user import User


class TopicProgress(TimestampMixin, Base):
    __tablename__ = "topic_progress"
    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "subject_id",
            "topic_id",
            name="uq_topic_progress_user_subject_topic",
        ),
        Index("ix_topic_progress_subject_topic", "subject_id", "topic_id"),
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
    is_completed: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        server_default="false",
        nullable=False,
    )
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    user: Mapped["User"] = relationship(back_populates="topic_progress")
