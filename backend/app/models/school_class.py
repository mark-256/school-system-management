from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Text
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database import Base

class SchoolClass(Base):
    __tablename__ = "classes"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    grade_level = Column(String, nullable=False)
    section = Column(String, nullable=False)
    subject = Column(String, nullable=False)
    room_number = Column(String)
    capacity = Column(Integer, default=30)
    academic_year = Column(String, nullable=False)
    teacher_id = Column(Integer, ForeignKey("users.id"))
