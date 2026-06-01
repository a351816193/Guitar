from sqlalchemy import JSON, Boolean, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.models.mixins import TimestampMixin


class Lesson(TimestampMixin, Base):
    __tablename__ = "lessons"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    chapter_id: Mapped[int] = mapped_column(ForeignKey("chapters.id"), nullable=False, index=True)
    code: Mapped[str] = mapped_column(String(32), nullable=False, unique=True, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    lesson_type: Mapped[str] = mapped_column(String(64), nullable=False)
    duration: Mapped[str] = mapped_column(String(64), nullable=False)
    level: Mapped[str] = mapped_column(String(64), nullable=False)
    bpm: Mapped[str] = mapped_column(String(64), nullable=False)
    visual: Mapped[str] = mapped_column(String(64), nullable=False)
    hook: Mapped[str] = mapped_column(Text, nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    tags: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    materials: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    visual_notes: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    goals: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    concepts: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    practice: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    mistakes: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    checkpoint: Mapped[str] = mapped_column(Text, nullable=False)
    assignment: Mapped[str] = mapped_column(Text, nullable=False)
    resources: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    coach: Mapped[str] = mapped_column(Text, nullable=False)
    sort: Mapped[int] = mapped_column(Integer, nullable=False, default=0, index=True)
    is_published: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True, index=True)

    chapter = relationship("Chapter", back_populates="lessons")
