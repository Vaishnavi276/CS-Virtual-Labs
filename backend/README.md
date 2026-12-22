# CS Virtual Labs Backend (Phase 18A)

FastAPI backend foundation for **CS Virtual Labs**, providing JWT authentication (Argon2 password hashing), PostgreSQL + SQLAlchemy 2.x models, Alembic migrations, health monitoring, and automatic Swagger documentation.

The existing React/Vite frontend at the repository root remains completely separate and independently runnable.

## Prerequisites
- Python **3.11+**
- PostgreSQL **14+** (running locally or remotely)
- Windows PowerShell (commands below)

## 1. Create and Activate Virtual Environment

```powershell
cd C:\Users\Vaishnavi\Desktop\CS-Virtual-Labs\backend
C:\Users\Vaishnavi\AppData\Local\Programs\Python\Python311\python.exe -m venv .venv
.\.venv\Scripts\Activate.ps1
```

## 2. Install Dependencies

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

## 3. PostgreSQL Database Setup

Open `psql` (or pgAdmin) and create the application database:

```sql
CREATE DATABASE cs_virtual_labs;
```

## 4. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your real local credentials and secret key:

```powershell
Copy-Item .env.example .env
```

Generate a strong random `SECRET_KEY`:

```powershell
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Required variables:
- `DATABASE_URL` — e.g. `postgresql+psycopg://postgres:<password>@localhost:5432/cs_virtual_labs`
- `SECRET_KEY` — long random signing key (never commit `.env`)
- `ACCESS_TOKEN_EXPIRE_MINUTES` — JWT lifetime in minutes (default: `60`)
- `ALLOWED_ORIGINS` — comma-separated frontend origins (e.g. `http://localhost:5173,http://127.0.0.1:5173`)

## 5. Run Database Migrations (Alembic)

```powershell
alembic upgrade head
```

Check current migration revision:

```powershell
alembic current
```

## 6. Start the FastAPI Server

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

## 7. API Endpoints & Swagger Documentation

- **Swagger UI:** http://127.0.0.1:8000/docs
- **ReDoc:** http://127.0.0.1:8000/redoc

### Health & Authentication
- `GET /` — API root status
- `GET /api/v1/health` — Application and database connectivity status
- `POST /api/v1/auth/register` — Register a student account (Argon2 hashed password)
- `POST /api/v1/auth/login` — OAuth2 password flow login returning a Bearer JWT (`username` = email)
- `GET /api/v1/auth/me` — Protected current-user profile
- `GET /api/v1/users/me` — Protected current-user profile

### Topic Progress (Bearer JWT required)
- `PUT /api/v1/progress/{subject_id}/{topic_id}` — Idempotently create/update authenticated user's completion status. Optional body: `{"is_completed": true}` (defaults to `true`; extra fields like `user_id` are rejected with `422`).
- `GET /api/v1/progress/me?subject_id=<id>&completed_only=false` — List current user's progress records.
- `GET /api/v1/progress/me/summary?subject_id=<id>` — Total/completed/remaining topics, overall percentage, and per-subject counts.

### Assessment Attempts (Bearer JWT required)
> **Important Note:** All MCQ questions and answer keys remain in the React frontend. Attempt records submitted to this API store **client-reported counts** (`score_percentage` is computed server-side from `correct_answers / total_questions`), not independently re-graded quiz submissions.

- `POST /api/v1/assessments/attempts` — Save a pre/post attempt:
  ```json
  {
    "subject_id": "digital-logic",
    "topic_id": "logic-gates",
    "assessment_type": "post",
    "total_questions": 4,
    "correct_answers": 3
  }
  ```
- `GET /api/v1/assessments/attempts/me?subject_id=<id>&topic_id=<id>&assessment_type=pre|post&limit=20&offset=0` — Paginated attempt history (newest first; `limit` 1–100).
- `GET /api/v1/assessments/attempts/me/summary` — Total, pre, and post attempt counts plus average and best score percentages.

### Student Dashboard (Bearer JWT required)
- `GET /api/v1/dashboard/summary` — Single aggregated summary containing `total_subjects` (`10`), `total_topics` (`68`, configured in `app/core/config.py`), `completed_topics`, `remaining_topics`, `overall_progress_percentage`, attempt counts, `average_assessment_score`, `recently_completed_topics` (latest 5), and `recent_assessment_attempts` (latest 5).

## 8. Run Automated Tests

Tests use an isolated in-memory SQLite database and never touch PostgreSQL:

```powershell
cd C:\Users\Vaishnavi\Desktop\CS-Virtual-Labs\backend
.\.venv\Scripts\pytest.exe -v
```
