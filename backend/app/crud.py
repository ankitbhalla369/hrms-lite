from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app import models, schemas


def get_employees(db: Session):
    return db.execute(select(models.Employee).order_by(models.Employee.id.desc())).scalars().all()


def get_employee(db: Session, employee_id: int):
    return db.get(models.Employee, employee_id)


def get_employee_by_email(db: Session, email: str):
    return db.execute(select(models.Employee).where(models.Employee.email == email)).scalar_one_or_none()


def create_employee(db: Session, employee_in: schemas.EmployeeCreate):
    employee = models.Employee(**employee_in.model_dump())
    db.add(employee)
    db.commit()
    db.refresh(employee)
    return employee


def update_employee(db: Session, employee: models.Employee, employee_in: schemas.EmployeeUpdate):
    for field, value in employee_in.model_dump().items():
        setattr(employee, field, value)
    db.commit()
    db.refresh(employee)
    return employee


def delete_employee(db: Session, employee: models.Employee):
    db.delete(employee)
    db.commit()


def get_attendance_records(db: Session):
    stmt = (
        select(models.Attendance)
        .options(joinedload(models.Attendance.employee))
        .order_by(models.Attendance.attendance_date.desc(), models.Attendance.id.desc())
    )
    return db.execute(stmt).scalars().unique().all()


def get_attendance_by_employee_and_date(db: Session, employee_id: int, attendance_date):
    stmt = select(models.Attendance).where(
        models.Attendance.employee_id == employee_id,
        models.Attendance.attendance_date == attendance_date,
    )
    return db.execute(stmt).scalar_one_or_none()


def create_attendance(db: Session, attendance_in: schemas.AttendanceCreate):
    attendance = models.Attendance(**attendance_in.model_dump())
    db.add(attendance)
    db.commit()
    db.refresh(attendance)
    return db.execute(
        select(models.Attendance)
        .options(joinedload(models.Attendance.employee))
        .where(models.Attendance.id == attendance.id)
    ).scalar_one()
