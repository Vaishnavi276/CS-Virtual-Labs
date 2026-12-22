from fastapi import APIRouter, Depends
from sqlalchemy import case, func, select
from sqlalchemy.orm import Session

from app.api.deps import get_current_active_user
from app.core.config import get_settings
from app.db.session import get_db
from app.models.assessment_attempt import AssessmentAttempt
from app.models.topic_progress import TopicProgress
from app.models.user import User
from app.schemas.dashboard import DashboardSummaryRead

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get(
    "/summary",
    response_model=DashboardSummaryRead,
    summary="Get authenticated student's dashboard summary",
)
def get_dashboard_summary(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
) -> DashboardSummaryRead:
    settings = get_settings()
    recent_limit = settings.recent_activity_limit

    completed_topics = int(
        db.scalar(
            select(func.count(TopicProgress.id)).where(
                TopicProgress.user_id == current_user.id,
                TopicProgress.is_completed.is_(True),
            )
        )
        or 0
    )

    attempt_stats = db.execute(
        select(
            func.count(AssessmentAttempt.id).label("total_attempts"),
            func.coalesce(
                func.sum(case((AssessmentAttempt.assessment_type == "pre", 1), else_=0)),
                0,
            ).label("pre_attempts"),
            func.coalesce(
                func.sum(case((AssessmentAttempt.assessment_type == "post", 1), else_=0)),
                0,
            ).label("post_attempts"),
            func.avg(AssessmentAttempt.score_percentage).label("avg_score"),
        ).where(AssessmentAttempt.user_id == current_user.id)
    ).one()

    recently_completed = list(
        db.scalars(
            select(TopicProgress)
            .where(
                TopicProgress.user_id == current_user.id,
                TopicProgress.is_completed.is_(True),
            )
            .order_by(TopicProgress.completed_at.desc(), TopicProgress.updated_at.desc())
            .limit(recent_limit)
        ).all()
    )

    recent_attempts = list(
        db.scalars(
            select(AssessmentAttempt)
            .where(AssessmentAttempt.user_id == current_user.id)
            .order_by(AssessmentAttempt.attempted_at.desc(), AssessmentAttempt.id.desc())
            .limit(recent_limit)
        ).all()
    )

    remaining_topics = max(0, settings.total_topics - completed_topics)
    overall_pct = (
        round((completed_topics / settings.total_topics) * 100, 2)
        if settings.total_topics > 0
        else 0.0
    )

    return DashboardSummaryRead(
        total_subjects=settings.total_subjects,
        total_topics=settings.total_topics,
        completed_topics=completed_topics,
        remaining_topics=remaining_topics,
        overall_progress_percentage=overall_pct,
        total_assessment_attempts=int(attempt_stats.total_attempts or 0),
        pre_assessment_attempts=int(attempt_stats.pre_attempts or 0),
        post_assessment_attempts=int(attempt_stats.post_attempts or 0),
        average_assessment_score=(
            round(float(attempt_stats.avg_score), 2) if attempt_stats.avg_score is not None else 0.0
        ),
        recently_completed_topics=recently_completed,
        recent_assessment_attempts=recent_attempts,
    )
