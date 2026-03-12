# HRMS Lite

HRMS Lite is a simple full-stack employee management and attendance tracking application.

## Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: FastAPI
- Database: PostgreSQL
- ORM: SQLAlchemy

## Features

- Employee CRUD
- Attendance marking
- Attendance list

## Folder Structure

```text
hrms-lite/
|-- backend/
|   |-- app/
|   |   |-- __init__.py
|   |   |-- config.py
|   |   |-- crud.py
|   |   |-- database.py
|   |   |-- main.py
|   |   |-- models.py
|   |   `-- schemas.py
|   |-- .env.example
|   `-- requirements.txt
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |   |-- AttendanceForm.jsx
|   |   |   |-- AttendanceTable.jsx
|   |   |   |-- EmployeeForm.jsx
|   |   |   `-- EmployeeTable.jsx
|   |   |-- api.js
|   |   |-- App.jsx
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- .env.example
|   |-- index.html
|   |-- package.json
|   |-- postcss.config.js
|   |-- tailwind.config.js
|   `-- vite.config.js
|-- .gitignore
|-- docker-compose.yml
`-- README.md
```

## Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

The backend will run on `http://localhost:8000`.

The backend uses `psycopg` v3 with a `postgresql+psycopg://...` connection string to avoid local
`pg_config` build issues on Windows.

## Frontend Setup

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The frontend will run on `http://localhost:5173`.

## PostgreSQL Setup

Use the included Docker Compose file:

```bash
docker compose up -d
```

This starts PostgreSQL on `localhost:5432` with:

- Database: `hrms_lite`
- User: `postgres`
- Password: `postgres`

For simplicity, migrations were not implemented.
Tables are created automatically using SQLAlchemy metadata.

## API Endpoints

- `GET /health`
- `GET /employees`
- `POST /employees`
- `PUT /employees/{employee_id}`
- `DELETE /employees/{employee_id}`
- `GET /attendance`
- `POST /attendance`
