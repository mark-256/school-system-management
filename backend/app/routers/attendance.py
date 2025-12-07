from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import date
from app import schemas, services
from app.database import get_db
from app.dependencies import get_current_active_user, require_teacher

router = APIRouter()

@router.post("/", response_model=schemas.AttendanceResponse)
async def create_attendance(
    attendance: schemas.AttendanceCreate,
    current_user: schemas.UserInDB = Depends(require_teacher),
    db: Session = Depends(get_db)
):
    attendance.recorded_by = current_user.id
    return services.create_attendance(db=db, attendance=attendance)

@router.get("/", response_model=List[schemas.AttendanceResponse])
async def read_attendance(
    class_id: int = None,
    student_id: int = None,
    date: date = None,
    skip: int = 0,
    limit: int = 100,
    current_user: schemas.UserInDB = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role == "student" and student_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    return services.get_attendance(
        db, 
        class_id=class_id, 
        student_id=student_id, 
        date=date,
        skip=skip, 
        limit=limit
    )