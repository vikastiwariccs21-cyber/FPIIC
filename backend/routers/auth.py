# routers/auth.py

from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status, Form
from sqlalchemy.orm import Session

from backend.schemas.user import User, UserCreate, Token
from backend.models.user import User as DBUser
from backend.core.database import get_db
from backend.utils.security import (
    get_password_hash,
    verify_password,
    create_access_token,
    get_current_user
)

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/signup", response_model=User)
def signup(user: UserCreate, db: Session = Depends(get_db)):
    """
    Create a new user. Expects JSON with user details.
    """
    existing_user = db.query(DBUser).filter(
        (DBUser.email == user.email) | (DBUser.username == user.username) | (DBUser.employee_id == user.employee_id)
    ).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email, username, or employee ID already registered"
        )
    hashed_pwd = get_password_hash(user.password)
    db_user = DBUser(
        email=user.email,
        username=user.username,
        hashed_password=hashed_pwd,
        employee_id=user.employee_id,
        full_name=user.full_name,
        date_of_birth=user.date_of_birth,
        gender=user.gender,
        beml_unit=user.beml_unit,
        department=user.department,
        designation=user.designation,
        employment_type=user.employment_type
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.post("/login", response_model=Token)
def login(
    username: str = Form(...),
    password: str = Form(...),
    db: Session = Depends(get_db)
):
    """
    Login with username and password as form data.
    Returns a JWT access token if credentials are valid.
    """
    user = db.query(DBUser).filter(DBUser.username == username).first()
    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is inactive"
        )
    # Increment login count
    user.login_count += 1
    db.commit()
    # Create token with username as subject
    access_token = create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me", response_model=User)
def get_current_user_info(
    current_username: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get current authenticated user's information.
    Requires valid JWT token in Authorization header.
    """
    user = db.query(DBUser).filter(DBUser.username == current_username).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user

@router.post("/logout")
def logout(current_username: str = Depends(get_current_user)):
    """
    Logout endpoint. Token invalidation is handled client-side by removing token from localStorage.
    This endpoint verifies the token is still valid before logout.
    """
    return {"message": f"User {current_username} logged out successfully"}
