from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app import schemas, services
from app.database import get_db
from app.dependencies import get_current_active_user, require_teacher

router = APIRouter()

@router.post("/", response_model=schemas.GradeResponse)
async def create_grade(
    grade: schemas.GradeCreate,
    current_user: schemas.UserInDB = Depends(require_teacher),
    db: Session = Depends(get_db)
):
    return services.create_grade(db=db, grade=grade)

@router.get("/", response_model=List[schemas.GradeResponse])
async def read_grades(
    class_id: int = None,
    student_id: int = None,
    skip: int = 0,
    limit: int = 100,
    current_user: schemas.UserInDB = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role == "student" and student_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    return services.get_grades(db, class_id=class_id, student_id=student_id, skip=skip, limit=limit)