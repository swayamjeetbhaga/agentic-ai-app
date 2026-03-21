from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from fastapi.responses import StreamingResponse
from datetime import datetime
import time

from app.agents.health_agent import run_agent
from app.auth.deps import get_current_user
from app.db.deps import get_db
from app.db.models import Chat, Message

router = APIRouter()

# ────────────────────────────────────────────────
class ChatRequest(BaseModel):
    question: str
    chat_id: int | None = None

class CreateChatRequest(BaseModel):
    title: str | None = None

# ────────────────────────────────────────────────
# NEW CHAT - Clean empty chat (no question needed)
# ────────────────────────────────────────────────
@router.post("/chats")
def create_new_chat(
    req: CreateChatRequest,
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    title = (req.title or "").strip()
    if not title:
        title = f"Chat {datetime.utcnow().strftime('%Y-%m-%d %H:%M')}"

    chat = Chat(
        user_id=user.id,
        title=title,
        updated_at=datetime.utcnow()
    )
    db.add(chat)
    db.commit()
    db.refresh(chat)

    return {
        "chat_id": chat.id,
        "title": chat.title,
        "updated_at": chat.updated_at.isoformat() if chat.updated_at else None
    }

# ─────────────
# ASK QUESTION 
# ─────────────
@router.post("/ask")
def ask(
    req: ChatRequest,
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    question = (req.question or "").strip()

    if not req.chat_id:
        # Create new chat
        title = question[:60].strip() + ("..." if len(question) > 60 else "") if question else f"Chat {datetime.utcnow().strftime('%Y-%m-%d %H:%M')}"
        chat = Chat(
            user_id=user.id,
            title=title,
            updated_at=datetime.utcnow()
        )
        db.add(chat)
        db.commit()
        db.refresh(chat)
        chat_id = chat.id
    else:
        chat = db.query(Chat).filter(Chat.id == req.chat_id, Chat.user_id == user.id).first()
        if not chat:
            raise HTTPException(status_code=404, detail="Chat not found")
        chat_id = chat.id

    # Save user message
    db.add(Message(chat_id=chat_id, role="user", content=question))
    db.commit()

    # Run agent
    answer = run_agent(question)

    # Save assistant message
    db.add(Message(chat_id=chat_id, role="assistant", content=answer))

    # Update timestamp + improve title on first real message
    chat.updated_at = datetime.utcnow()
    if question and chat.title.startswith("Chat "):
        chat.title = question[:60].strip() + ("..." if len(question) > 60 else "")

    db.commit()

    return {
        "chat_id": chat_id,
        "answer": answer,
        "title": chat.title
    }

# ────────────
# STREAM CHAT 
# ────────────
@router.post("/stream")
def stream_chat(
    req: ChatRequest,
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    def generate():
        question = (req.question or "").strip()
        
        if not req.chat_id:
            title = question[:60].strip() + ("..." if len(question) > 60 else "") if question else f"Chat {datetime.utcnow().strftime('%Y-%m-%d %H:%M')}"
            chat = Chat(
                user_id=user.id,
                title=title,
                updated_at=datetime.utcnow()
            )
            db.add(chat)
            db.commit()
            db.refresh(chat)
            chat_id = chat.id
        else:
            chat = db.query(Chat).filter(Chat.id == req.chat_id, Chat.user_id == user.id).first()
            if not chat:
                return
            chat_id = chat.id

        db.add(Message(chat_id=chat_id, role="user", content=question))
        db.commit()

        answer = run_agent(question)
        
        for word in answer.split():
            yield word + " "
            time.sleep(0.03)

        db.add(Message(chat_id=chat_id, role="assistant", content=answer))
        
        chat.updated_at = datetime.utcnow()
        if question and chat.title.startswith("Chat "):
            chat.title = question[:60].strip() + ("..." if len(question) > 60 else "")
        
        db.commit()

    return StreamingResponse(generate(), media_type="text/plain")

# ───────────
# GET HISTORY
# ───────────
@router.get("/history")
def get_history(
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    chats = (
        db.query(Chat)
        .filter(Chat.user_id == user.id)
        .order_by(Chat.updated_at.desc())
        .all()
    )
    return [
        {
            "id": chat.id,
            "title": chat.title or "New conversation",
            "updated_at": chat.updated_at.isoformat() if chat.updated_at else None
        }
        for chat in chats
    ]

# ─────────────────────────
# GET SINGLE CHAT MESSAGES
# ─────────────────────────
@router.get("/{chat_id}")
def get_chat(
    chat_id: int,
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == user.id).first()
    if not chat:
        raise HTTPException(status_code=404, detail="Chat not found")
    
    messages = (
        db.query(Message)
        .filter(Message.chat_id == chat_id)
        .order_by(Message.id.asc())
        .all()
    )
    return [
        {"role": msg.role, "content": msg.content}
        for msg in messages
    ]