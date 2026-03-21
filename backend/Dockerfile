FROM python:3.11

WORKDIR /app

# Copy only the inner app folder — this eliminates the extra nesting
COPY . .

RUN pip install --no-cache-dir \
    fastapi \
    uvicorn[standard] \
    sqlalchemy \
    psycopg2-binary \
    python-jose \
    passlib[bcrypt]==1.7.4 \
    bcrypt==4.0.1 \
    langchain \
    langchain_google_genai \
    langchain huggingface_hub \
    langchain_huggingface \
    sentence-transformers \
    langchain-community \
    langchain-core \
    ollama \
    langchain-ollama \
    langgraph \
    qdrant-client \
    pydantic[email] \
    asyncpg \
    python-dotenv \
    beautifulsoup4 \
    requests \
    pypdf \
    langchain-text-splitters

CMD ["uvicorn","app.main:app","--host","0.0.0.0","--port","8000"]