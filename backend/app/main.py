from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import auth, users, classes, grades, attendance, schedules
from app.config import settings

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="School Management System API",
    description="API for managing school operations",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["authentication"])
app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(classes.router, prefix="/api/classes", tags=["classes"])
app.include_router(grades.router, prefix="/api/grades", tags=["grades"])
app.include_router(attendance.router, prefix="/api/attendance", tags=["attendance"])
app.include_router(schedules.router, prefix="/api/schedules", tags=["schedules"])

@app.get("/")
def read_root():
    return {"message": "Welcome to School Management System API"}

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "school-management-api"}