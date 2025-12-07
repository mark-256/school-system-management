from sqlalchemy.orm import Session
from app import schemas, models

def get_class(db: Session, class_id: int):
    return db.query(models.SchoolClass).filter(models.SchoolClass.id == class_id).first()

def get_classes(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.SchoolClass).offset(skip).limit(limit).all()

def create_class(db: Session, class_data: schemas.ClassCreate):
    db_class = models.SchoolClass(**class_data.dict())
    db.add(db_class)
    db.commit()
    db.refresh(db_class)
    return db_class