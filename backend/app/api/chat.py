from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.agents.health_agent import run_agent
from app.db.deps import get_db
from app.auth.deps import get_current_user

router = APIRouter()


# -------------------------
# Request Schema
# -------------------------
class ChatRequest(BaseModel):
    question: str


# -------------------------
# Response Schema
# -------------------------
class ChatResponse(BaseModel):
    answer: str


# -------------------------
# Protected Route
# -------------------------
@router.post("/ask", response_model=ChatResponse)
def ask(
    request: ChatRequest,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    try:
        # user is email (from JWT)
        user_email = user

        # Run agent with context
        response = run_agent(
            query=request.question,
            user=user_email,   # future: use user_id
            db=db              # for memory
        )

        return {"answer": response}

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error processing request: {str(e)}"
        )