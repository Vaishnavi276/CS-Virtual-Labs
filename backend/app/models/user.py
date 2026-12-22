from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import Boolean, String, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.assessment_attempt import AssessmentAttempt
    from app.models.topic_progress import TopicProgress


class User(TimestampMixin, Base):
    __tablename__ = "users"

    id: Mapped[UUID] = mapped_column(Uuid(as_uuid=True), primary_key=True, default=uuid4)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, server_default="true", nullable=False)

    topic_progress: Mapped[list["TopicProgress"]] = relationship(
        back_populates="user",
        cascade="all, delete-orphan",
    )
    assessment_attempts: Mapped[list["AssessmentAttempt"]] = relationship(
        back_populates="user",
        cascade="all, delete-orphan",
    )
