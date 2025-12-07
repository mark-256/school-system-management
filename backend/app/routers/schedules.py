from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app import schemas, services
from app.database import get_db
from app.dependencies import get_current_active_user, require_admin

router = APIRouter()

@router.post("/", response_model=schemas.ScheduleResponse)
async def create_schedule(
    schedule: schemas.ScheduleCreate,
    current_user: schemas.UserInDB = Depends(require_admin),
    db: Session = Depends(get_db)
):
    return services.create_schedule(db=db, schedule=schedule)

@router.get("/student/{student_id}", response_model=List[schemas.ScheduleResponse])
async def read_student_schedule(
    student_id: int,
    current_user: schemas.UserInDB = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role == "student" and student_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    return services.get_student_schedule(db, student_id=student_id)