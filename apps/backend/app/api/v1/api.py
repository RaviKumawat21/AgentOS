from fastapi import APIRouter

from app.api.v1.endpoints import health, database, organizations, users, agents

api_router = APIRouter()

api_router.include_router(health.router)
api_router.include_router(database.router, tags=["Database"])
api_router.include_router(organizations.router)
api_router.include_router(users.router)
api_router.include_router(agents.router)