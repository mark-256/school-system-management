from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app import schemas, services
from app.database import get_db
from app.dependencies import get_current_active_user, require_admin

router = APIRouter()

@router.get("/", response_model=List[schemas.UserResponse])
async def read_users(
    skip: int = 0,
    limit: int = 100,
    current_user: schemas.UserInDB = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not enough permissions")
    users = services.get_users(db, skip=skip, limit=limit)
    return users

@router.get("/me", response_model=schemas.UserResponse)
async def read_user_me(
    current_user: schemas.UserInDB = Depends(get_current_active_user)
):
    return current_user