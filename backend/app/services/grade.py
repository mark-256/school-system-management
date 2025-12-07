from sqlalchemy.orm import Session
from app import schemas, models

def get_grades(db: Session, class_id: int = None, student_id: int = None, skip: int = 0, limit: int = 100):
    query = db.query(models.Grade)
    
    if class_id:
        query = query.filter(models.Grade.class_id == class_id)
    if student_id:
        query = query.filter(models.Grade.student_id == student_id)
    
    return query.offset(skip).limit(limit).all()

def create_grade(db: Session, grade: schemas.GradeCreate):
    percentage = (grade.score / grade.max_score) * 100
    grade_letter = calculate_grade_letter(percentage)
    
    db_grade = models.Grade(
        **grade.dict(),
        grade_percentage=percentage,
        grade_letter=grade_letter
    )
    db.add(db_grade)
    db.commit()
    db.refresh(db_grade)
    return db_grade

def calculate_grade_letter(percentage: float):
    if percentage >= 90:
        return "A"
    elif percentage >= 80:
        return "B"
    elif percentage >= 70:
        return "C"
    elif percentage >= 60:
        return "D"
    else:
        return "F"