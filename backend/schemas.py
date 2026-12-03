
from datetime import datetime
from pydantic import BaseModel, ConfigDict


# Common student fields
class StudentBase(BaseModel):
    name: str
    email: str
    phone: str | None = None
    course: str


# Schema for adding a student
class StudentCreate(StudentBase):
    pass


# Schema for updating a student
class StudentUpdate(BaseModel):
    name: str | None = None
    email: str | None = None
    phone: str | None = None
    course: str | None = None


# Schema for displaying student details
class StudentResponse(StudentBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
