from fastapi import FastAPI

# DB
from app.db.session import engine, Base
import app.db.models  # IMPORTANT: load models

# Vector DB
from app.vectordb.services import create_collection

# Routers
from app.api import chat  # make sure this exists
# from app.api import vector (optional if you created it)

from app.api import ingest

from app.api import routes as auth_routes



app = FastAPI(title="Agentic AI Health Assistant")


# -------------------------
# Startup Events
# -------------------------
@app.on_event("startup")
def startup_event():

    # Create Postgres tables
    Base.metadata.create_all(bind=engine)

    # Initialize Qdrant collection
    create_collection()

    print("✅ Database and Vector DB initialized")


# -------------------------
# Routes
# -------------------------
@app.get("/")
def root():
    return {"message": "Health AI Backend Running 🚀"}


# Include routers
app.include_router(chat.router, prefix="/api", tags=["chat"])
# app.include_router(vector.router, prefix="/api", tags=["vector"])

app.include_router(ingest.router, prefix="/api", tags=["ingest"])

app.include_router(auth_routes.router, prefix="/auth", tags=["auth"])
