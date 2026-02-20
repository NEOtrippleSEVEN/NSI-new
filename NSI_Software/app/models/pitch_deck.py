"""
PitchDeck model for uploaded pitch deck files.
"""

from sqlalchemy import Column, String, Integer, ForeignKey, Enum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
import enum

from app.db.base import Base, TimeStampMixin


class DeckStatus(str, enum.Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class PitchDeck(Base, TimeStampMixin):
    """Uploaded pitch deck file."""

    __tablename__ = "pitch_decks"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    company_id = Column(UUID(as_uuid=True), ForeignKey("companies.id", ondelete="SET NULL"), nullable=True)

    filename = Column(String(500), nullable=False)
    file_path = Column(String(1000), nullable=False)
    file_type = Column(String(20), nullable=False)  # pdf, pptx
    file_size = Column(Integer)
    status = Column(String(20), default="pending", nullable=False)
    page_count = Column(Integer)

    # Relationships
    analysis = relationship("DeckAnalysis", back_populates="deck", uselist=False, cascade="all, delete-orphan")

    def __repr__(self):
        return f"<PitchDeck {self.filename}>"
