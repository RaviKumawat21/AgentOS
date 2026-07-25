from __future__ import annotations

from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.common.models import BaseModel
from typing import TYPE_CHECKING
from uuid import UUID

if TYPE_CHECKING:
    from app.models.organization import Organization

class User(BaseModel):
    __tablename__ = "users"

    from uuid import UUID

    organization_id: Mapped[UUID] = mapped_column(
        ForeignKey("organizations.id", ondelete="CASCADE"),
        nullable=False,
    )

    name: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    email: Mapped[str] = mapped_column(
        String(255),
        unique=True,
        index=True,
        nullable=False,
    )

    organization: Mapped["Organization"] = relationship(
        back_populates="users"
    )