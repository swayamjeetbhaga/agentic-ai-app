from app.vectordb.services import search_text

def retrieve_context(query: str) -> str:
    vector_results = search_text(query)
    medical_context = "\n\n".join([r.get("text", str(r)) for r in vector_results]) if vector_results else ""

    return f"""
Reliable medical knowledge from trusted sources:
{medical_context}

Use this information naturally and warmly in your reply. Do not list it or sound like a textbook.
"""