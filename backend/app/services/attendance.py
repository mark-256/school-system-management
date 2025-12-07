from sqlalchemy.orm import Session
from app import schemas, models

def get_attendance(db: Session, class_id: int = None, student_id: int = None, date=None, skip: int = 0, limit: int = 100):
    query = db.query(models.Attendance)
    
    if class_id:
        query = query.filter(models.Attendance.class_id == class_id)
    if student_id:
        query = query.filter(models.Attendance.student_id == student_id)
    if date:
        query = query.filter(models.Attendance.date >= date)
    
    return query.offset(skip).limit(limit).all()

def create_attendance(db: Session, attendance: schemas.AttendanceCreate):
    db_attendance = models.Attendance(**attendance.dict())
    db.add(db_attendance)
    db.commit()
    db.refresh(db_attendance)
    return db_attendance