from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.course import (
    ChapterAdminOut,
    ChapterCreate,
    ChapterPageResponse,
    ChapterUpdate,
    LessonCreate,
    LessonDetailOut,
    LessonPageResponse,
    LessonUpdate
)
from app.services.course_service import (
    create_admin_chapter,
    create_admin_lesson,
    delete_admin_chapter,
    delete_admin_lesson,
    get_admin_chapter,
    get_admin_lesson,
    list_admin_chapters,
    list_admin_lessons,
    update_admin_chapter,
    update_admin_lesson
)


router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/chapters", response_model=ChapterPageResponse)
def chapter_list(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    keyword: str | None = None,
    db: Session = Depends(get_db)
):
    items, meta = list_admin_chapters(db, page, page_size, keyword)
    return {"items": items, "meta": meta}


@router.get("/chapters/{chapter_id}", response_model=ChapterAdminOut)
def chapter_detail(chapter_id: int, db: Session = Depends(get_db)):
    return get_admin_chapter(db, chapter_id)


@router.post("/chapters", response_model=ChapterAdminOut)
def chapter_create(payload: ChapterCreate, db: Session = Depends(get_db)):
    return create_admin_chapter(db, payload)


@router.put("/chapters/{chapter_id}", response_model=ChapterAdminOut)
def chapter_update(chapter_id: int, payload: ChapterUpdate, db: Session = Depends(get_db)):
    return update_admin_chapter(db, chapter_id, payload)


@router.delete("/chapters/{chapter_id}")
def chapter_delete(chapter_id: int, db: Session = Depends(get_db)):
    return delete_admin_chapter(db, chapter_id)


@router.get("/lessons", response_model=LessonPageResponse)
def lesson_list(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    keyword: str | None = None,
    chapter_id: int | None = None,
    db: Session = Depends(get_db)
):
    items, meta = list_admin_lessons(db, page, page_size, keyword, chapter_id)
    return {"items": items, "meta": meta}


@router.get("/lessons/{lesson_id}", response_model=LessonDetailOut)
def lesson_detail(lesson_id: int, db: Session = Depends(get_db)):
    return get_admin_lesson(db, lesson_id)


@router.post("/lessons", response_model=LessonDetailOut)
def lesson_create(payload: LessonCreate, db: Session = Depends(get_db)):
    return create_admin_lesson(db, payload)


@router.put("/lessons/{lesson_id}", response_model=LessonDetailOut)
def lesson_update(lesson_id: int, payload: LessonUpdate, db: Session = Depends(get_db)):
    return update_admin_lesson(db, lesson_id, payload)


@router.delete("/lessons/{lesson_id}")
def lesson_delete(lesson_id: int, db: Session = Depends(get_db)):
    return delete_admin_lesson(db, lesson_id)
