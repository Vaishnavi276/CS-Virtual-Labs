from fastapi import APIRouter, Depends

from app.api.deps import get_current_active_user
from app.models.user import User
from app.schemas.user import UserRead

router = APIRouter(prefix="/users", tags=["Users"])


@router.get(
    "/me",
    response_model=UserRead,
    summary="Get authenticated user profile",
)
def read_user_me(
    current_user: User = Depends(get_current_active_user),
) -> User:
    return current_user
