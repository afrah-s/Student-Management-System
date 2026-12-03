
from sqlalchemy import Column, Integer, String, DateTime, func

from database import Base


class Student(Base):

    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)

    email = Column(String(150), unique=True, nullable=False)

    phone = Column(String(15), nullable=True)

    course = Column(String(100), nullable=False)

    created_at = Column(
        DateTime,
        server_default=func.now()
    )
