from fastapi import APIRouter

from app.api.v1.endpoints import health
from app.api.v1.endpoints import database



api_router = APIRouter()

api_router.include_router(
    database.router,
    tags=["Database"],
)
api_router.include_router(health.router)