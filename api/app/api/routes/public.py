from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.course import PublicChapterOut, PublicCourseHomeOut, PublicLessonDetail
from app.services.course_service import get_course_home, get_public_lesson_by_code, list_public_chapters


router = APIRouter(prefix="/public", tags=["Public"])


@router.get("/course/home", response_model=PublicCourseHomeOut)
def course_home(db: Session = Depends(get_db)):
    return get_course_home(db)


@router.get("/chapters", response_model=list[PublicChapterOut])
def chapter_list(db: Session = Depends(get_db)):
    return list_public_chapters(db)


@router.get("/lessons/{lesson_code}", response_model=PublicLessonDetail)
def lesson_detail(lesson_code: str, db: Session = Depends(get_db)):
    return get_public_lesson_by_code(db, lesson_code)
