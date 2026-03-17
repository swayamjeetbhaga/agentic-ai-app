from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.deps import get_db
from app.db.models import Chat

router = APIRouter()


@router.get("/chats")

def get_chats(db: Session = Depends(get_db)):

    chats = db.query(Chat).all()

    return chats