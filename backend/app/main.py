from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .core.config import settings
from .routers import auth, projects, documents
from .schemas import HealthResponse

app = FastAPI(
    title=settings.app_name,
    version=settings.version,
    description="Backend for the NEXOVARA research workspace. Early development.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(projects.router)
app.include_router(documents.router)


@app.get("/health", response_model=HealthResponse, tags=["system"])
def health() -> HealthResponse:
    """Reports that the API process is up. Checks no database or other service yet."""
    return HealthResponse(status="ok", service="nexovara-api", version=app.version)