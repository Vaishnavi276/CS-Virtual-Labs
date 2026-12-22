from pydantic import BaseModel

from app.schemas.assessment import AssessmentAttemptRead
from app.schemas.progress import TopicProgressRead


class DashboardSummaryRead(BaseModel):
    total_subjects: int
    total_topics: int
    completed_topics: int
    remaining_topics: int
    overall_progress_percentage: float
    total_assessment_attempts: int
    pre_assessment_attempts: int
    post_assessment_attempts: int
    average_assessment_score: float
    recently_completed_topics: list[TopicProgressRead]
    recent_assessment_attempts: list[AssessmentAttemptRead]
