from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.deps import get_db
from app.auth.schemas import UserCreate, UserLogin, Token
from app.auth.service import create_user, authenticate_user, get_user_by_email
from app.auth.security import create_access_token


router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=dict, status_code=status.HTTP_201_CREATED)
def register(user: UserCreate, db: Session = Depends(get_db)):
    """
    Register a new user.
    Returns success message (you can also return token if you want auto-login after register).
    """
    create_user(db, user.email, user.password)
    return {"message": "User registered successfully"}


@router.post("/login", response_model=Token)
def login(form_data: UserLogin, db: Session = Depends(get_db)):
    """
    OAuth2 compatible token login (returns JWT).
    """
    user = authenticate_user(db, form_data.email, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token = create_access_token(
        data={"sub": user.email}  # you can add {"sub": user.email, "id": user.id}
    )
    return {"access_token": access_token, "token_type": "bearer"}