import os
from dotenv import load_dotenv
from langchain_ollama import ChatOllama

load_dotenv()

llm = ChatOllama(
    model="gemma3:4b",
    base_url="http://host.docker.internal:11434",
    temperature=0.0
)

def classify_query(query: str) -> int:
    prompt = f"""
Classify the query into EXACTLY one category. Reply with only the number.

1 = Personal symptoms or patient-specific issue (fatigue, brain fog, "I feel sleepy while studying")
2 = General disease explanation or information request
3 = Complex medical reasoning or comparison

Query: {query}

Answer (only the number):
"""
    result = llm.invoke(prompt)
    try:
        return int(result.content.strip())
    except:
        return 2  # safe default