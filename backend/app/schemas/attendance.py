from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.models.attendance import AttendanceStatus

class AttendanceBase(BaseModel):
    student_id: int
    class_id: int
    date: datetime
    status: AttendanceStatus
    notes: Optional[str] = None

class AttendanceCreate(AttendanceBase):
    recorded_by: int

class AttendanceResponse(AttendanceBase):
    id: int
    recorded_at: datetime
    
    class Config:
        from_attributes = True