import importlib

from app.services.auth import authenticate_user, create_access_token, verify_password, get_password_hash
from app.services.user import get_user, get_user_by_email, get_user_by_username, get_users, create_user

# Dynamically import the class module to avoid using 'class' as a keyword
class_module = importlib.import_module('app.services.class')
get_class = class_module.get_class
get_classes = class_module.get_classes
create_class = class_module.create_class

from app.services.grade import get_grades, create_grade
from app.services.attendance import get_attendance, create_attendance
from app.services.schedule import get_student_schedule, create_schedule
