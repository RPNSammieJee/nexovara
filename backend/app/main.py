from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import models  # noqa: F401  (registers the tables)
from .core.config import settings
from .db.session import Base, engine
from .routers import auth, projects
from .schemas import HealthResponse


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Dev convenience only. Alembic migrations replace this in the next step.
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title=settings.app_name,
    version=settings.version,
    description="Backend for the NEXOVARA research workspace. Early development.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(projects.router)


@app.get("/health", response_model=HealthResponse, tags=["system"])
def health() -> HealthResponse:
    """Reports that the API process is up. Checks no database or other service yet."""
    return HealthResponse(status="ok", service="nexovara-api", version=app.version)