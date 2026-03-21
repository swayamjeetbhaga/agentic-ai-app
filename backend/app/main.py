from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# DB
from app.db.session import engine, Base
import app.db.models  # IMPORTANT: load models

# Vector DB
from app.vectordb.services import create_collection

# Routers
from app.api import chat 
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

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",     # Vite dev server
        "http://127.0.0.1:5173",
        "http://localhost:3000",     # if you ever test on another port
        # "https://your-frontend-domain.com",  ← add later for production
        "*"                          # ← temporary
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS", "PUT", "DELETE"],  
    allow_headers=["Content-Type", "Authorization", "Accept"],  
)


# -------------------------
# Routes
# -------------------------
@app.get("/")
def root():
    return {"message": "Health AI Backend Running 🚀"}


# Include routers
app.include_router(chat.router, prefix="/api", tags=["chat"])
app.include_router(ingest.router, prefix="/api", tags=["ingest"])
app.include_router(auth_routes.router, tags=["auth"])
