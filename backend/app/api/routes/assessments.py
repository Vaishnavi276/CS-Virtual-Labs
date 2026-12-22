from decimal import Decimal, ROUND_HALF_UP

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import case, func, select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.deps import get_current_active_user
from app.db.session import get_db
from app.models.assessment_attempt import AssessmentAttempt
from app.models.user import User
from app.schemas.assessment import (
    SLUG_PATTERN,
    AssessmentAttemptCreate,
    AssessmentAttemptListResponse,
    AssessmentAttemptRead,
    AssessmentSummaryRead,
    AssessmentType,
)

router = APIRouter(prefix="/assessments", tags=["Assessments"])


def _clean_optional_slug(value: str | None, label: str, max_len: int) -> str | None:
    if value is None:
        return None
    cleaned = value.strip().lower()
    if not cleaned or len(cleaned) > max_len or not SLUG_PATTERN.match(cleaned):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Invalid {label}: use lowercase letters, digits, hyphens, or underscores.",
        )
    return cleaned


@router.post(
    "/attempts",
    response_model=AssessmentAttemptRead,
    status_code=status.HTTP_201_CREATED,
    summary="Record a student's assessment attempt (server-calculated percentage)",
)
def create_assessment_attempt(
    payload: AssessmentAttemptCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
) -> AssessmentAttempt:
    # Score percentage is ALWAYS computed server-side from submitted counts.
    score_pct = (
        (Decimal(payload.correct_answers) * Decimal(100)) / Decimal(payload.total_questions)
    ).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

    attempt = AssessmentAttempt(
        user_id=current_user.id,
        subject_id=payload.subject_id,
        topic_id=payload.topic_id,
        assessment_type=payload.assessment_type,
        total_questions=payload.total_questions,
        correct_answers=payload.correct_answers,
        score_percentage=score_pct,
    )
    db.add(attempt)
    try:
        db.commit()
    except SQLAlchemyError as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to record assessment attempt.",
        ) from exc

    db.refresh(attempt)
    return attempt


@router.get(
    "/attempts/me",
    response_model=AssessmentAttemptListResponse,
    summary="List authenticated user's assessment attempt history with filtering and pagination",
)
def get_my_assessment_attempts(
    subject_id: str | None = Query(default=None, max_length=80),
    topic_id: str | None = Query(default=None, max_length=120),
    assessment_type: AssessmentType | None = Query(default=None),
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
) -> AssessmentAttemptListResponse:
    clean_subject = _clean_optional_slug(subject_id, "subject_id", 80)
    clean_topic = _clean_optional_slug(topic_id, "topic_id", 120)

    filters = [AssessmentAttempt.user_id == current_user.id]
    if clean_subject is not None:
        filters.append(AssessmentAttempt.subject_id == clean_subject)
    if clean_topic is not None:
        filters.append(AssessmentAttempt.topic_id == clean_topic)
    if assessment_type is not None:
        filters.append(AssessmentAttempt.assessment_type == assessment_type)

    total = int(db.scalar(select(func.count(AssessmentAttempt.id)).where(*filters)) or 0)
    items = list(
        db.scalars(
            select(AssessmentAttempt)
            .where(*filters)
            .order_by(AssessmentAttempt.attempted_at.desc(), AssessmentAttempt.id.desc())
            .offset(offset)
            .limit(limit)
        ).all()
    )

    return AssessmentAttemptListResponse(
        items=items,
        total=total,
        limit=limit,
        offset=offset,
    )


@router.get(
    "/attempts/me/summary",
    response_model=AssessmentSummaryRead,
    summary="Get authenticated user's aggregated assessment summary",
)
def get_my_assessment_summary(
    subject_id: str | None = Query(default=None, max_length=80),
    topic_id: str | None = Query(default=None, max_length=120),
    assessment_type: AssessmentType | None = Query(default=None),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
) -> AssessmentSummaryRead:
    clean_subject = _clean_optional_slug(subject_id, "subject_id", 80)
    clean_topic = _clean_optional_slug(topic_id, "topic_id", 120)

    filters = [AssessmentAttempt.user_id == current_user.id]
    if clean_subject is not None:
        filters.append(AssessmentAttempt.subject_id == clean_subject)
    if clean_topic is not None:
        filters.append(AssessmentAttempt.topic_id == clean_topic)
    if assessment_type is not None:
        filters.append(AssessmentAttempt.assessment_type == assessment_type)

    row = db.execute(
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
            func.max(AssessmentAttempt.score_percentage).label("best_score"),
        ).where(*filters)
    ).one()

    return AssessmentSummaryRead(
        total_attempts=int(row.total_attempts or 0),
        pre_attempts=int(row.pre_attempts or 0),
        post_attempts=int(row.post_attempts or 0),
        average_score_percentage=round(float(row.avg_score), 2) if row.avg_score is not None else 0.0,
        best_score_percentage=round(float(row.best_score), 2) if row.best_score is not None else 0.0,
    )
