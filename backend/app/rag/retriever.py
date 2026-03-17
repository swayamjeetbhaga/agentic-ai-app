from app.vectordb.services import search_text
from app.db.deps import get_db
from app.db.models import Chat


def retrieve_context(query, db):

    vector_results = search_text(query)

    patient_history = db.query(Chat).all()

    return {
        "vector_context": vector_results,
        "patient_history": patient_history
    }