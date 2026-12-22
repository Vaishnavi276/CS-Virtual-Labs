import re
from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

SLUG_PATTERN = re.compile(r"^[a-z0-9][a-z0-9_-]*$")
AssessmentType = Literal["pre", "post"]


class AssessmentAttemptCreate(BaseModel):
    """Client-submitted assessment attempt record.

    NOTE: Because MCQ questions and answer keys remain in the React frontend,
    these attempts store client-reported counts (score_percentage is calculated
    server-side from total_questions and correct_answers, not independently
    re-graded). Extra fields such as user_id or score_percentage are forbidden.
    """

    model_config = ConfigDict(extra="forbid")

    subject_id: str = Field(..., min_length=1, max_length=80)
    topic_id: str = Field(..., min_length=1, max_length=120)
    assessment_type: AssessmentType
    total_questions: int = Field(..., gt=0, le=500)
    correct_answers: int = Field(..., ge=0, le=500)

    @field_validator("subject_id", "topic_id")
    @classmethod
    def validate_slug(cls, value: str) -> str:
        cleaned = value.strip().lower()
        if not SLUG_PATTERN.match(cleaned):
            raise ValueError("Identifier must contain only lowercase letters, digits, hyphens, or underscores.")
        return cleaned

    @model_validator(mode="after")
    def validate_correct_within_total(self) -> "AssessmentAttemptCreate":
        if self.correct_answers > self.total_questions:
            raise ValueError("correct_answers cannot exceed total_questions.")
        return self


class AssessmentAttemptRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    subject_id: str
    topic_id: str
    assessment_type: AssessmentType
    total_questions: int
    correct_answers: int
    score_percentage: float
    attempted_at: datetime


class AssessmentAttemptListResponse(BaseModel):
    items: list[AssessmentAttemptRead]
    total: int
    limit: int
    offset: int


class AssessmentSummaryRead(BaseModel):
    total_attempts: int
    pre_attempts: int
    post_attempts: int
    average_score_percentage: float
    best_score_percentage: float
