FROM python:3.11

WORKDIR /app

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
    langchain-google-genai \
    langgraph \
    qdrant-client \
    asyncpg \
    python-dotenv \
    beautifulsoup4 \
    requests \
    pypdf \
    langchain-text-splitters

CMD ["python","-m","uvicorn","app.main:app","--host","0.0.0.0","--port","8000"]