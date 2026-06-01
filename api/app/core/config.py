from functools import lru_cache
from typing import List

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Guitar Learning API"
    app_env: str = "development"
    app_host: str = "0.0.0.0"
    app_port: int = 8000
    app_cors_origins: List[str] | str = Field(
        default_factory=lambda: [
            "http://localhost:8080",
            "http://127.0.0.1:8081",
            "http://localhost:8082",
            "http://127.0.0.1:8082"
        ]
    )
    database_url: str = "mysql+pymysql://root:123456@127.0.0.1:3306/guitar_app?charset=utf8mb4"
    auto_create_tables: bool = True
    auto_seed_data: bool = True

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore"
    )

    @field_validator("app_cors_origins", mode="after")
    @classmethod
    def parse_cors_origins(cls, value):
        if isinstance(value, str):
            return [item.strip() for item in value.split(",") if item.strip()]
        return value


@lru_cache
def get_settings() -> Settings:
    return Settings()
