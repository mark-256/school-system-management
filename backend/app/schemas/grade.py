from pydantic import BaseModel, validator
from typing import Optional
from datetime import datetime

class GradeBase(BaseModel):
    student_id: int
    class_id: int
    assignment_name: str
    score: float
    max_score: float
    comments: Optional[str] = None

class GradeCreate(GradeBase):
    graded_by: int
    
    @validator('score')
    def validate_score(cls, v, values):
        if 'max_score' in values and v > values['max_score']:
            raise ValueError('Score cannot be greater than max score')
        return v

class GradeResponse(GradeBase):
    id: int
    grade_percentage: float
    grade_letter: str
    graded_at: datetime
    
    class Config:
        from_attributes = True