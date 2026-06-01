import json
from pathlib import Path

from fastapi import HTTPException, status
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, joinedload

from app.models import Chapter, Course, Lesson
from app.schemas.common import PageMeta


SEED_PATH = Path(__file__).resolve().parents[1] / "data" / "course_seed.json"


def seed_default_course_data(db: Session) -> None:
    existing = db.scalar(select(func.count(Course.id)))
    if existing and existing > 0:
        return

    payload = json.loads(SEED_PATH.read_text(encoding="utf-8"))
    course = Course(
        slug="guitar-learning-path",
        name=payload["productName"],
        tagline=payload["tagline"],
        stats=payload["stats"]
    )
    db.add(course)
    db.flush()

    for chapter_index, chapter_item in enumerate(payload["chapters"], start=1):
        chapter = Chapter(
            course_id=course.id,
            code=chapter_item["id"],
            title=chapter_item["title"],
            description=chapter_item["description"],
            outcome=chapter_item["outcome"],
            accent=chapter_item["accent"],
            progress=chapter_item["progress"],
            sort=chapter_index,
            is_published=True
        )
        db.add(chapter)
        db.flush()

        for lesson_index, lesson_item in enumerate(chapter_item["lessons"], start=1):
            db.add(
                Lesson(
                    chapter_id=chapter.id,
                    code=lesson_item["id"],
                    title=lesson_item["title"],
                    lesson_type=lesson_item["type"],
                    duration=lesson_item["duration"],
                    level=lesson_item["level"],
                    bpm=lesson_item["bpm"],
                    visual=lesson_item["visual"],
                    hook=lesson_item["hook"],
                    summary=lesson_item["summary"],
                    tags=lesson_item["tags"],
                    materials=lesson_item["materials"],
                    visual_notes=lesson_item["visualNotes"],
                    goals=lesson_item["goals"],
                    concepts=lesson_item["concepts"],
                    practice=lesson_item["practice"],
                    mistakes=lesson_item["mistakes"],
                    checkpoint=lesson_item["checkpoint"],
                    assignment=lesson_item["assignment"],
                    resources=lesson_item["resources"],
                    coach=lesson_item["coach"],
                    sort=lesson_index,
                    is_published=True
                )
            )

    db.commit()


def get_course_home(db: Session) -> dict:
    course = db.execute(
        select(Course)
        .options(joinedload(Course.chapters).joinedload(Chapter.lessons))
        .where(Course.is_active.is_(True))
        .order_by(Course.id.asc())
    ).unique().scalars().first()
    if not course:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="课程数据不存在")

    return {
        "productName": course.name,
        "tagline": course.tagline,
        "stats": course.stats,
        "chapters": [
            _chapter_to_public(chapter)
            for chapter in sorted(course.chapters, key=lambda item: item.sort)
            if chapter.is_published
        ]
    }


def list_public_chapters(db: Session) -> list[dict]:
    chapters = db.scalars(
        select(Chapter)
        .options(joinedload(Chapter.lessons))
        .where(Chapter.is_published.is_(True))
        .order_by(Chapter.sort.asc(), Chapter.id.asc())
    ).unique().all()
    return [_chapter_to_public(chapter) for chapter in chapters]


def get_public_lesson_by_code(db: Session, lesson_code: str) -> Lesson:
    lesson = db.scalar(
        select(Lesson)
        .where(Lesson.code == lesson_code, Lesson.is_published.is_(True))
    )
    if not lesson:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="课程小节不存在")
    return {
        "id": lesson.code,
        "title": lesson.title,
        "type": lesson.lesson_type,
        "duration": lesson.duration,
        "level": lesson.level,
        "bpm": lesson.bpm,
        "visual": lesson.visual,
        "hook": lesson.hook,
        "summary": lesson.summary,
        "tags": lesson.tags,
        "materials": lesson.materials,
        "visualNotes": lesson.visual_notes,
        "goals": lesson.goals,
        "concepts": lesson.concepts,
        "practice": lesson.practice,
        "mistakes": lesson.mistakes,
        "checkpoint": lesson.checkpoint,
        "assignment": lesson.assignment,
        "resources": lesson.resources,
        "coach": lesson.coach
    }


def list_admin_chapters(db: Session, page: int, page_size: int, keyword: str | None):
    stmt = select(Chapter)
    count_stmt = select(func.count(Chapter.id))

    if keyword:
        condition = or_(Chapter.title.contains(keyword), Chapter.description.contains(keyword))
        stmt = stmt.where(condition)
        count_stmt = count_stmt.where(condition)

    total = db.scalar(count_stmt) or 0
    items = db.scalars(
        stmt.order_by(Chapter.sort.asc(), Chapter.id.asc())
        .offset((page - 1) * page_size)
        .limit(page_size)
    ).all()
    return items, PageMeta(total=total, page=page, page_size=page_size)


def get_admin_chapter(db: Session, chapter_id: int) -> Chapter:
    chapter = db.get(Chapter, chapter_id)
    if not chapter:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="章节不存在")
    return chapter


def create_admin_chapter(db: Session, payload):
    _ensure_course_exists(db, payload.course_id)
    _ensure_chapter_code_unique(db, payload.code)
    chapter = Chapter(**payload.model_dump())
    db.add(chapter)
    db.commit()
    db.refresh(chapter)
    return chapter


def update_admin_chapter(db: Session, chapter_id: int, payload):
    chapter = get_admin_chapter(db, chapter_id)
    data = payload.model_dump(exclude_unset=True)
    if "course_id" in data:
        _ensure_course_exists(db, data["course_id"])
    if "code" in data:
        _ensure_chapter_code_unique(db, data["code"], chapter_id=chapter.id)
    for field, value in data.items():
        setattr(chapter, field, value)
    db.commit()
    db.refresh(chapter)
    return chapter


def delete_admin_chapter(db: Session, chapter_id: int):
    chapter = get_admin_chapter(db, chapter_id)
    db.delete(chapter)
    db.commit()
    return {"message": "章节已删除"}


def list_admin_lessons(db: Session, page: int, page_size: int, keyword: str | None, chapter_id: int | None):
    stmt = select(Lesson)
    count_stmt = select(func.count(Lesson.id))

    if keyword:
        condition = or_(Lesson.title.contains(keyword), Lesson.summary.contains(keyword))
        stmt = stmt.where(condition)
        count_stmt = count_stmt.where(condition)

    if chapter_id:
        stmt = stmt.where(Lesson.chapter_id == chapter_id)
        count_stmt = count_stmt.where(Lesson.chapter_id == chapter_id)

    total = db.scalar(count_stmt) or 0
    items = db.scalars(
        stmt.order_by(Lesson.code.asc())
        .offset((page - 1) * page_size)
        .limit(page_size)
    ).all()
    return items, PageMeta(total=total, page=page, page_size=page_size)


def get_admin_lesson(db: Session, lesson_id: int) -> Lesson:
    lesson = db.get(Lesson, lesson_id)
    if not lesson:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="课程小节不存在")
    return lesson


def create_admin_lesson(db: Session, payload):
    data = payload.model_dump()
    _ensure_chapter_exists(db, data["chapter_id"])
    _ensure_lesson_code_unique(db, data["code"])
    data["visual_notes"] = data.pop("visual_notes")
    lesson = Lesson(**data)
    db.add(lesson)
    db.commit()
    db.refresh(lesson)
    return lesson


def update_admin_lesson(db: Session, lesson_id: int, payload):
    lesson = get_admin_lesson(db, lesson_id)
    data = payload.model_dump(exclude_unset=True)
    if "chapter_id" in data:
        _ensure_chapter_exists(db, data["chapter_id"])
    if "code" in data:
        _ensure_lesson_code_unique(db, data["code"], lesson_id=lesson.id)
    for field, value in data.items():
        mapped_field = "visual_notes" if field == "visual_notes" else field
        setattr(lesson, mapped_field, value)
    db.commit()
    db.refresh(lesson)
    return lesson


def delete_admin_lesson(db: Session, lesson_id: int):
    lesson = get_admin_lesson(db, lesson_id)
    db.delete(lesson)
    db.commit()
    return {"message": "课程小节已删除"}


def _chapter_to_public(chapter: Chapter) -> dict:
    return {
        "id": chapter.code,
        "title": chapter.title,
        "description": chapter.description,
        "outcome": chapter.outcome,
        "accent": chapter.accent,
        "progress": chapter.progress,
        "lessons": [
            {
                "id": lesson.code,
                "title": lesson.title,
                "type": lesson.lesson_type,
                "duration": lesson.duration,
                "level": lesson.level,
                "bpm": lesson.bpm,
                "visual": lesson.visual,
                "hook": lesson.hook,
                "summary": lesson.summary,
                "tags": lesson.tags
            }
            for lesson in sorted(chapter.lessons, key=lambda item: item.sort)
            if lesson.is_published
        ]
    }


def _ensure_course_exists(db: Session, course_id: int) -> None:
    if db.get(Course, course_id):
        return
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="所属课程不存在")


def _ensure_chapter_exists(db: Session, chapter_id: int) -> None:
    if db.get(Chapter, chapter_id):
        return
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="所属章节不存在")


def _ensure_chapter_code_unique(db: Session, code: str, chapter_id: int | None = None) -> None:
    stmt = select(Chapter).where(Chapter.code == code)
    existing = db.scalar(stmt)
    if existing and existing.id != chapter_id:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="章节编码已存在")


def _ensure_lesson_code_unique(db: Session, code: str, lesson_id: int | None = None) -> None:
    stmt = select(Lesson).where(Lesson.code == code)
    existing = db.scalar(stmt)
    if existing and existing.id != lesson_id:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="课程小节编码已存在")
