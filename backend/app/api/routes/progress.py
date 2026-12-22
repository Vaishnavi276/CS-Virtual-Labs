from fastapi import APIRouter, Body, Depends, HTTPException, Path, Query, status
from sqlalchemy import func, select
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.deps import get_current_active_user
from app.core.config import get_settings
from app.db.base import utc_now
from app.db.session import get_db
from app.models.topic_progress import TopicProgress
from app.models.user import User
from app.schemas.assessment import SLUG_PATTERN
from app.schemas.progress import (
    ProgressSummaryRead,
    ProgressUpdateRequest,
    SubjectProgressItem,
    TopicProgressRead,
)

router = APIRouter(prefix="/progress", tags=["Progress"])


def _validate_slug_param(value: str, label: str, max_len: int) -> str:
    cleaned = value.strip().lower()
    if not cleaned or len(cleaned) > max_len or not SLUG_PATTERN.match(cleaned):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Invalid {label}: use lowercase letters, digits, hyphens, or underscores.",
        )
    return cleaned


@router.put(
    "/{subject_id}/{topic_id}",
    response_model=TopicProgressRead,
    summary="Create or update authenticated user's topic progress (idempotent)",
)
def upsert_topic_progress(
    subject_id: str = Path(..., min_length=1, max_length=80),
    topic_id: str = Path(..., min_length=1, max_length=120),
    payload: ProgressUpdateRequest | None = Body(default=None),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
) -> TopicProgress:
    clean_subject = _validate_slug_param(subject_id, "subject_id", 80)
    clean_topic = _validate_slug_param(topic_id, "topic_id", 120)
    desired_completed = True if payload is None else payload.is_completed

    now = utc_now()
    record = db.scalar(
        select(TopicProgress).where(
            TopicProgress.user_id == current_user.id,
            TopicProgress.subject_id == clean_subject,
            TopicProgress.topic_id == clean_topic,
        )
    )

    if record is None:
        record = TopicProgress(
            user_id=current_user.id,
            subject_id=clean_subject,
            topic_id=clean_topic,
            is_completed=desired_completed,
            completed_at=now if desired_completed else None,
        )
        db.add(record)
    else:
        if desired_completed and not record.is_completed:
            record.is_completed = True
            record.completed_at = now
        elif not desired_completed and record.is_completed:
            record.is_completed = False
            record.completed_at = None
        # Repeated completed=True calls stay idempotent and preserve completed_at.

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        existing = db.scalar(
            select(TopicProgress).where(
                TopicProgress.user_id == current_user.id,
                TopicProgress.subject_id == clean_subject,
                TopicProgress.topic_id == clean_topic,
            )
        )
        if existing is not None:
            return existing
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Could not save topic progress due to a conflicting record.",
        )
    except SQLAlchemyError as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to update topic progress.",
        ) from exc

    db.refresh(record)
    return record


@router.get(
    "/me",
    response_model=list[TopicProgressRead],
    summary="List authenticated user's topic progress records",
)
def get_my_progress(
    subject_id: str | None = Query(default=None, max_length=80),
    completed_only: bool = Query(default=False),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
) -> list[TopicProgress]:
    stmt = select(TopicProgress).where(TopicProgress.user_id == current_user.id)
    if subject_id is not None:
        clean_subject = _validate_slug_param(subject_id, "subject_id", 80)
        stmt = stmt.where(TopicProgress.subject_id == clean_subject)
    if completed_only:
        stmt = stmt.where(TopicProgress.is_completed.is_(True))

    stmt = stmt.order_by(TopicProgress.updated_at.desc())
    return list(db.scalars(stmt).all())


@router.get(
    "/me/summary",
    response_model=ProgressSummaryRead,
    summary="Get authenticated user's topic completion summary",
)
def get_my_progress_summary(
    subject_id: str | None = Query(default=None, max_length=80),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
) -> ProgressSummaryRead:
    settings = get_settings()

    stmt = (
        select(
            TopicProgress.subject_id,
            func.count(TopicProgress.id).label("completed_count"),
        )
        .where(
            TopicProgress.user_id == current_user.id,
            TopicProgress.is_completed.is_(True),
        )
        .group_by(TopicProgress.subject_id)
        .order_by(TopicProgress.subject_id.asc())
    )
    if subject_id is not None:
        clean_subject = _validate_slug_param(subject_id, "subject_id", 80)
        stmt = stmt.where(TopicProgress.subject_id == clean_subject)

    rows = db.execute(stmt).all()
    by_subject = [
        SubjectProgressItem(subject_id=row.subject_id, completed_topics=int(row.completed_count))
        for row in rows
    ]
    completed_topics = sum(item.completed_topics for item in by_subject)
    remaining_topics = max(0, settings.total_topics - completed_topics)
    percentage = (
        round((completed_topics / settings.total_topics) * 100, 2)
        if settings.total_topics > 0
        else 0.0
    )

    return ProgressSummaryRead(
        total_subjects=settings.total_subjects,
        total_topics=settings.total_topics,
        completed_topics=completed_topics,
        remaining_topics=remaining_topics,
        overall_progress_percentage=percentage,
        by_subject=by_subject,
    )
