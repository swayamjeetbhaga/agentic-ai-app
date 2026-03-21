import uuid
from qdrant_client.models import PointStruct, VectorParams, Distance

from app.vectordb.client import qdrant_client
from app.vectordb.embeddings import embeddings


COLLECTION_NAME = "documents"


def create_collection():

    collections = qdrant_client.get_collections().collections

    if COLLECTION_NAME not in [c.name for c in collections]:

        qdrant_client.create_collection(
            collection_name=COLLECTION_NAME,
            vectors_config=VectorParams(
                size=768,
                distance=Distance.COSINE
            ),
        )


def store_text(text: str):

    vector = embeddings.embed_query(text)

    point = PointStruct(
        id=str(uuid.uuid4()),
        vector=vector,
        payload={"text": text},
    )

    qdrant_client.upsert(
        collection_name=COLLECTION_NAME,
        points=[point],
    )


def search_text(query: str):
    embedding = embeddings.embed_query(query)

    results = qdrant_client.query_points(
        collection_name=COLLECTION_NAME,
        query=embedding,
        limit=5
    )

    return [point.payload for point in results.points]