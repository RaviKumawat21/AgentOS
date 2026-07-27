from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    organization_id: UUID
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr


class UserRead(BaseModel):
    id: UUID
    organization_id: UUID
    name: str
    email: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}