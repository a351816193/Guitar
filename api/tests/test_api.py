import os
from pathlib import Path

import pytest
from fastapi.testclient import TestClient


TEST_DB_PATH = Path(__file__).resolve().parent / "test_guitar_api.sqlite3"
if TEST_DB_PATH.exists():
    TEST_DB_PATH.unlink()

os.environ["DATABASE_URL"] = f"sqlite:///{TEST_DB_PATH}"
os.environ["AUTO_CREATE_TABLES"] = "true"
os.environ["AUTO_SEED_DATA"] = "true"
os.environ["APP_CORS_ORIGINS"] = "http://localhost:8080,http://127.0.0.1:8081"

from app.db.base import Base
from app.db.session import engine
from app.main import create_app


@pytest.fixture(scope="module")
def client():
    Base.metadata.drop_all(bind=engine)
    app = create_app()
    with TestClient(app) as test_client:
        yield test_client
    Base.metadata.drop_all(bind=engine)
    if TEST_DB_PATH.exists():
        TEST_DB_PATH.unlink()


def test_public_course_home(client: TestClient):
    response = client.get("/api/v1/public/course/home")

    assert response.status_code == 200
    payload = response.json()
    assert payload["productName"] == "弦路 · Chord Path"
    assert len(payload["chapters"]) == 5
    assert payload["chapters"][0]["id"] == "1"
    assert payload["chapters"][0]["lessons"][0]["id"] == "1.1"


def test_public_lesson_detail(client: TestClient):
    response = client.get("/api/v1/public/lessons/5.1")

    assert response.status_code == 200
    payload = response.json()
    assert payload["id"] == "5.1"
    assert payload["title"] == "制定高效练习计划与克服瓶颈"
    assert len(payload["practice"]) > 0
    assert len(payload["materials"]) > 0
    assert len(payload["visualNotes"]) > 0


def test_admin_chapter_crud(client: TestClient):
    create_response = client.post(
        "/api/v1/admin/chapters",
        json={
            "course_id": 1,
            "code": "6",
            "title": "录音与复盘",
            "description": "学习用手机和 DAW 记录练习结果。",
            "outcome": "建立可复盘的练习档案。",
            "accent": "#f97316",
            "progress": 0,
            "sort": 6,
            "is_published": True
        }
    )

    assert create_response.status_code == 200
    chapter = create_response.json()
    chapter_id = chapter["id"]
    assert chapter["code"] == "6"

    update_response = client.put(
        f"/api/v1/admin/chapters/{chapter_id}",
        json={
            "title": "录音、复盘与作品整理",
            "progress": 35
        }
    )

    assert update_response.status_code == 200
    assert update_response.json()["title"] == "录音、复盘与作品整理"

    delete_response = client.delete(f"/api/v1/admin/chapters/{chapter_id}")
    assert delete_response.status_code == 200


def test_admin_lesson_crud(client: TestClient):
    create_response = client.post(
        "/api/v1/admin/lessons",
        json={
            "chapter_id": 1,
            "code": "1.5",
            "title": "调音器与基础保养",
            "lesson_type": "tool",
            "duration": "14 min",
            "level": "Beginner",
            "bpm": "60-80",
            "visual": "guitar-anatomy",
            "hook": "先把琴调准，后面的耳朵训练才有意义。",
            "summary": "认识夹式调音器、手机调音器和换弦后的稳定期。",
            "tags": ["调音", "保养"],
            "materials": ["民谣吉他", "调音器", "备用琴弦"],
            "visual_notes": [
                {"title": "调音顺序", "body": "从 6 弦到 1 弦逐根校准，避免反复来回。"}
            ],
            "goals": ["学会标准音调弦", "理解音高偏差"],
            "concepts": [
                {"title": "标准定弦", "body": "E A D G B E 是常见的民谣吉他调弦方式。"}
            ],
            "practice": [
                {"time": "5 min", "title": "空弦调音", "detail": "配合调音器逐根调到绿色区域。"}
            ],
            "mistakes": ["一次拧太多导致断弦风险"],
            "checkpoint": "能在 3 分钟内完成一次标准调音。",
            "assignment": "连续 3 天记录每天的调音耗时。",
            "resources": ["推荐使用带噪声过滤的调音器 App。"],
            "coach": "调音是每天练琴前的固定动作，不要省略。",
            "sort": 5,
            "is_published": True
        }
    )

    assert create_response.status_code == 200
    lesson = create_response.json()
    lesson_id = lesson["id"]
    assert lesson["code"] == "1.5"

    update_response = client.put(
        f"/api/v1/admin/lessons/{lesson_id}",
        json={
            "title": "调音器、换弦与基础保养",
            "bpm": "60-90"
        }
    )

    assert update_response.status_code == 200
    assert update_response.json()["title"] == "调音器、换弦与基础保养"

    delete_response = client.delete(f"/api/v1/admin/lessons/{lesson_id}")
    assert delete_response.status_code == 200
