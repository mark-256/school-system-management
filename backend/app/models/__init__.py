from app.models.user import User, UserRole
from app.models.school_class import SchoolClass
from app.models.enrollment import ClassEnrollment
from app.models.schedule import ClassSchedule, DayOfWeek
from app.models.attendance import Attendance, AttendanceStatus
from app.models.grade import Grade

User.teaching_classes = None
User.enrollments = None
User.attendances = None
User.grades = None