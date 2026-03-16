from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return {"message": "Agentic AI Backend Running"}