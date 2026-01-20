# schemas/user.py

from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import date

class UserBase(BaseModel):
    email: EmailStr
    username: str
    employee_id: str
    full_name: str
    date_of_birth: Optional[date] = None
    gender: Optional[str] = None
    beml_unit: str
    department: str
    designation: str
    employment_type: str
    login_count: Optional[int] = 0

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
