from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime


class UserBase(BaseModel):
    email: EmailStr
    username: str
    first_name: str
    last_name: str
    role: str = Field(..., pattern="^(client|freelancer)$")


class UserCreate(UserBase):
    password: str = Field(..., min_length=6)
    password2: str = Field(..., min_length=6)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class User(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


class Token(BaseModel):
    access: str
    refresh: str
    user: User


class TokenData(BaseModel):
    email: Optional[str] = None
