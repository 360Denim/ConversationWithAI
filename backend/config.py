from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict


ROOT_DIR = Path(__file__).resolve().parent.parent

class Settings(BaseSettings):
    OPENAI_API_KEY: str | None = None
    GOOGLE_API_KEY: str | None = None
    GROQ_API_KEY: str | None = None
    OPENROUTER_API_KEY: str | None = None

    DEFAULT_PROVIDER: str = "groq"

    model_config = SettingsConfigDict(
       env_file=ROOT_DIR / ".env",

        extra="ignore"
    )


settings = Settings()