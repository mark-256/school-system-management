from pydantic import BaseModel
from typing import Optional
from datetime import time, datetime
from app.models.schedule import DayOfWeek

class ScheduleBase(BaseModel):
    class_id: int
    day_of_week: DayOfWeek
    start_time: time
    end_time: time

class ScheduleCreate(ScheduleBase):
    pass

class ScheduleResponse(ScheduleBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True