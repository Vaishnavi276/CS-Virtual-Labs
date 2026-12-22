from functools import lru_cache
from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    app_name: str = "CS Virtual Labs API"
    environment: str = "development"
    api_v1_prefix: str = "/api/v1"

    database_url: str = "postgresql+psycopg://postgres:postgres@localhost:5432/cs_virtual_labs"
    secret_key: str = "dev-only-insecure-change-me-in-production-env"
    access_token_expire_minutes: int = 60
    jwt_algorithm: str = "HS256"
    allowed_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    # Single source of truth for curriculum counts (topic content stays in frontend).
    total_subjects: int = 10
    total_topics: int = 68
    recent_activity_limit: int = 5

    @field_validator("access_token_expire_minutes", "total_subjects", "total_topics", "recent_activity_limit")
    @classmethod
    def validate_positive_ints(cls, value: int) -> int:
        if value <= 0:
            raise ValueError("Configuration count/duration values must be positive integers.")
        return value

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
