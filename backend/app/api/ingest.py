from fastapi import APIRouter
from app.rag.ingestion import ingest_from_url

router = APIRouter()


@router.post("/ingest")

def ingest(url: str):

    ingest_from_url(url)

    return {"message": "Data ingested successfully"}