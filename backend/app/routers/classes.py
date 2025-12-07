from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app import schemas, services
from app.database import get_db
from app.dependencies import get_current_active_user, require_admin

router = APIRouter()

@router.post("/", response_model=schemas.ClassResponse)
async def create_class(
    class_data: schemas.ClassCreate,
    current_user: schemas.UserInDB = Depends(require_admin),
    db: Session = Depends(get_db)
):
    return services.create_class(db=db, class_data=class_data)

@router.get("/", response_model=List[schemas.ClassResponse])
async def read_classes(
    skip: int = 0,
    limit: int = 100,
    current_user: schemas.UserInDB = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    return services.get_classes(db, skip=skip, limit=limit)