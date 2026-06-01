from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, Field

from app.schemas.common import PageResponse


class StatItem(BaseModel):
    value: str
    label: str


class VisualNote(BaseModel):
    title: str
    body: str


class ConceptItem(BaseModel):
    title: str
    body: str


class PracticeItem(BaseModel):
    time: str
    title: str
    detail: str


class LessonBase(BaseModel):
    code: str
    title: str
    lesson_type: str
    duration: str
    level: str
    bpm: str
    visual: str
    hook: str
    summary: str
    tags: List[str] = Field(default_factory=list)
    materials: List[str] = Field(default_factory=list)
    visual_notes: List[VisualNote] = Field(default_factory=list)
    goals: List[str] = Field(default_factory=list)
    concepts: List[ConceptItem] = Field(default_factory=list)
    practice: List[PracticeItem] = Field(default_factory=list)
    mistakes: List[str] = Field(default_factory=list)
    checkpoint: str
    assignment: str
    resources: List[str] = Field(default_factory=list)
    coach: str
    sort: int = 0
    is_published: bool = True


class LessonCreate(LessonBase):
    chapter_id: int


class LessonUpdate(BaseModel):
    code: Optional[str] = None
    title: Optional[str] = None
    lesson_type: Optional[str] = None
    duration: Optional[str] = None
    level: Optional[str] = None
    bpm: Optional[str] = None
    visual: Optional[str] = None
    hook: Optional[str] = None
    summary: Optional[str] = None
    tags: Optional[List[str]] = None
    materials: Optional[List[str]] = None
    visual_notes: Optional[List[VisualNote]] = None
    goals: Optional[List[str]] = None
    concepts: Optional[List[ConceptItem]] = None
    practice: Optional[List[PracticeItem]] = None
    mistakes: Optional[List[str]] = None
    checkpoint: Optional[str] = None
    assignment: Optional[str] = None
    resources: Optional[List[str]] = None
    coach: Optional[str] = None
    sort: Optional[int] = None
    is_published: Optional[bool] = None
    chapter_id: Optional[int] = None


class LessonPublicOut(BaseModel):
    id: int
    code: str
    title: str
    lesson_type: str
    duration: str
    level: str
    bpm: str
    visual: str
    hook: str
    summary: str
    tags: List[str]

    model_config = ConfigDict(from_attributes=True)


class LessonDetailOut(LessonPublicOut):
    chapter_id: int
    materials: List[str]
    visual_notes: List[VisualNote]
    goals: List[str]
    concepts: List[ConceptItem]
    practice: List[PracticeItem]
    mistakes: List[str]
    checkpoint: str
    assignment: str
    resources: List[str]
    coach: str
    sort: int
    is_published: bool
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ChapterBase(BaseModel):
    course_id: int
    code: str
    title: str
    description: str
    outcome: str
    accent: str = "#2dd4bf"
    progress: int = Field(default=0, ge=0, le=100)
    sort: int = 0
    is_published: bool = True


class ChapterCreate(ChapterBase):
    pass


class ChapterUpdate(BaseModel):
    code: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    outcome: Optional[str] = None
    accent: Optional[str] = None
    progress: Optional[int] = Field(default=None, ge=0, le=100)
    sort: Optional[int] = None
    is_published: Optional[bool] = None
    course_id: Optional[int] = None


class ChapterPublicOut(BaseModel):
    id: int
    code: str
    title: str
    description: str
    outcome: str
    accent: str
    progress: int
    sort: int
    lessons: List[LessonPublicOut] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)


class ChapterAdminOut(BaseModel):
    id: int
    course_id: int
    code: str
    title: str
    description: str
    outcome: str
    accent: str
    progress: int
    sort: int
    is_published: bool
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class CourseHomeOut(BaseModel):
    id: int
    slug: str
    product_name: str
    tagline: str
    stats: List[StatItem]
    chapters: List[ChapterPublicOut]


class CourseSummaryOut(BaseModel):
    id: int
    slug: str
    product_name: str
    tagline: str
    stats: List[StatItem]


ChapterPageResponse = PageResponse[ChapterAdminOut]
LessonPageResponse = PageResponse[LessonDetailOut]


class PublicLessonSummary(BaseModel):
    id: str
    title: str
    type: str
    duration: str
    level: str
    bpm: str
    visual: str
    hook: str
    summary: str
    tags: List[str]


class PublicLessonDetail(BaseModel):
    id: str
    title: str
    type: str
    duration: str
    level: str
    bpm: str
    visual: str
    hook: str
    summary: str
    tags: List[str]
    materials: List[str]
    visualNotes: List[VisualNote]
    goals: List[str]
    concepts: List[ConceptItem]
    practice: List[PracticeItem]
    mistakes: List[str]
    checkpoint: str
    assignment: str
    resources: List[str]
    coach: str


class PublicChapterOut(BaseModel):
    id: str
    title: str
    description: str
    outcome: str
    accent: str
    progress: int
    lessons: List[PublicLessonSummary]


class PublicCourseHomeOut(BaseModel):
    productName: str
    tagline: str
    stats: List[StatItem]
    chapters: List[PublicChapterOut]
