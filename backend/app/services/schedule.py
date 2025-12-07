from sqlalchemy.orm import Session
from app import schemas, models

def get_student_schedule(db: Session, student_id: int):
    enrollments = db.query(models.ClassEnrollment).filter(
        models.ClassEnrollment.student_id == student_id
    ).all()
    
    schedules = []
    for enrollment in enrollments:
        class_schedules = db.query(models.ClassSchedule).filter(
            models.ClassSchedule.class_id == enrollment.class_id
        ).all()
        schedules.extend(class_schedules)
    
    return schedules

def create_schedule(db: Session, schedule: schemas.ScheduleCreate):
    db_schedule = models.ClassSchedule(**schedule.dict())
    db.add(db_schedule)
    db.commit()
    db.refresh(db_schedule)
    return db_schedule