import os
from dotenv import load_dotenv
from langchain_ollama import ChatOllama

load_dotenv()

llm = ChatOllama(
    model="gemma3:4b",
    base_url="http://host.docker.internal:11434",
    temperature=0.0  # strict yes/no
)

def grade_context(query: str, context: str) -> bool:
    prompt = f"""
You are grading context for a warm, friendly, empathetic medical AI (like a caring nurse chatting with a friend).

Query: {query}
Context: {context}

Check these 3 things:
1. Is the context relevant to the query?
2. Is it medically safe and accurate?
3. Can I turn this into a natural, warm, conversational reply (no headings, no robotic tone)?

Answer with ONLY "YES" or "NO".
"""
    result = llm.invoke(prompt)
    return result.content.strip().upper() == "YES"