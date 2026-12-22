from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.db.session import check_db_connection, get_db

router = APIRouter()


@router.get("/", tags=["Health"], summary="API Root")
def root() -> dict[str, str]:
    settings = get_settings()
    return {
        "name": settings.app_name,
        "status": "ok",
        "docs": "/docs",
    }


@router.get("/api/v1/health", tags=["Health"], summary="Health and Database Check")
def health_check(
    response: Response,
    db: Session = Depends(get_db),
) -> dict[str, str]:
    settings = get_settings()
    db_ok = check_db_connection(db)
    if not db_ok:
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
    return {
        "status": "ok" if db_ok else "degraded",
        "environment": settings.environment,
        "database": "connected" if db_ok else "unreachable",
    }
