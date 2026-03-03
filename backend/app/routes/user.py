from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.user import User
from sqlalchemy import text
from app.schemas.user import UserCreate

router = APIRouter()

@router.post("/users/")
def create_user(user: UserCreate, db: Session = Depends(get_db)):

    db_user = User(
        email=user.email,
        full_name=user.full_name,
        hashed_password="test123",
        role=user.role,
        is_active=True
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return {"status": "insert worked"}