# Guitar Backend API

FastAPI + MySQL backend for the guitar learning application.

## Features

- Public course APIs for the frontend
- Admin CRUD APIs for chapters and lessons
- SQLAlchemy models with MySQL-ready schema
- Seed loader that imports the existing 20-lesson course content
- Built-in pytest API tests that can run against SQLite locally

## Structure

- `app/main.py`
- `app/core/`
- `app/api/`
- `app/db/`
- `app/models/`
- `app/schemas/`
- `app/services/`
- `app/utils/`

## Quick Start

1. Create and activate a Python virtual environment
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Copy env:

```bash
cp .env.example .env
```

4. Update `DATABASE_URL` to your MySQL database

5. Run:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Test

```bash
pytest
```

The test suite uses a temporary SQLite database, so you can verify the API without preparing MySQL first.

## Main Endpoints

- `GET /api/v1/health`
- `GET /api/v1/public/course/home`
- `GET /api/v1/public/chapters`
- `GET /api/v1/public/lessons/{lesson_code}`
- `GET /api/v1/admin/chapters`
- `POST /api/v1/admin/chapters`
- `PUT /api/v1/admin/chapters/{chapter_id}`
- `DELETE /api/v1/admin/chapters/{chapter_id}`
- `GET /api/v1/admin/lessons`
- `POST /api/v1/admin/lessons`
- `PUT /api/v1/admin/lessons/{lesson_id}`
- `DELETE /api/v1/admin/lessons/{lesson_id}`
