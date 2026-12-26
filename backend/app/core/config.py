from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "NEXOVARA API"
    version: str = "0.1.0"
    database_url: str = "sqlite:///./nexovara.db"
    # Required, no default: the app refuses to start without a real secret.
    secret_key: str
    access_token_minutes: int = 30
    cors_origins: list[str] = ["http://localhost:5173"]

    # Document uploads
    storage_dir: str = "storage"
    max_upload_mb: int = 10
    max_pdf_pages: int = 300


settings = Settings()