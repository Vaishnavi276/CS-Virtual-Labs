from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class ProgressUpdateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    is_completed: bool = True


class TopicProgressRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    subject_id: str
    topic_id: str
    is_completed: bool
    completed_at: datetime | None
    created_at: datetime
    updated_at: datetime


class SubjectProgressItem(BaseModel):
    subject_id: str
    completed_topics: int


class ProgressSummaryRead(BaseModel):
    total_subjects: int
    total_topics: int
    completed_topics: int
    remaining_topics: int
    overall_progress_percentage: float
    by_subject: list[SubjectProgressItem]
