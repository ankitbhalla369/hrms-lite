from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app import crud, models, schemas
from app.config import settings
from app.database import Base, engine, get_db


Base.metadata.create_all(bind=engine)

app = FastAPI(title="HRMS Lite API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/employees", response_model=list[schemas.EmployeeRead])
def list_employees(db: Session = Depends(get_db)):
    return crud.get_employees(db)


@app.post("/employees", response_model=schemas.EmployeeRead, status_code=status.HTTP_201_CREATED)
def create_employee(employee_in: schemas.EmployeeCreate, db: Session = Depends(get_db)):
    existing = crud.get_employee_by_email(db, employee_in.email)
    if existing:
        raise HTTPException(status_code=400, detail="Employee email already exists")
    return crud.create_employee(db, employee_in)


@app.put("/employees/{employee_id}", response_model=schemas.EmployeeRead)
def update_employee(employee_id: int, employee_in: schemas.EmployeeUpdate, db: Session = Depends(get_db)):
    employee = crud.get_employee(db, employee_id)
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    existing = crud.get_employee_by_email(db, employee_in.email)
    if existing and existing.id != employee_id:
        raise HTTPException(status_code=400, detail="Employee email already exists")

    return crud.update_employee(db, employee, employee_in)


@app.delete("/employees/{employee_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_employee(employee_id: int, db: Session = Depends(get_db)):
    employee = crud.get_employee(db, employee_id)
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    crud.delete_employee(db, employee)


@app.get("/attendance", response_model=list[schemas.AttendanceRead])
def list_attendance(db: Session = Depends(get_db)):
    return crud.get_attendance_records(db)


@app.post("/attendance", response_model=schemas.AttendanceRead, status_code=status.HTTP_201_CREATED)
def mark_attendance(attendance_in: schemas.AttendanceCreate, db: Session = Depends(get_db)):
    employee = crud.get_employee(db, attendance_in.employee_id)
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    existing = crud.get_attendance_by_employee_and_date(
        db, attendance_in.employee_id, attendance_in.attendance_date
    )
    if existing:
        raise HTTPException(status_code=400, detail="Attendance already marked for this date")

    return crud.create_attendance(db, attendance_in)
