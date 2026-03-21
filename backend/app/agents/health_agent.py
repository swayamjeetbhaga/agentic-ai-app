import os
from dotenv import load_dotenv
from langgraph.graph import StateGraph
from typing import TypedDict, List
from langchain_ollama import ChatOllama
from app.rag.retriever import retrieve_context
from app.rag.grader import grade_context
from app.agents.classifier import classify_query

load_dotenv()

llm = ChatOllama(
    model="gemma3:4b",
    base_url="http://host.docker.internal:11434",
    temperature=0.7   # natural & friendly
)

class AgentState(TypedDict):
    query: str
    history: List[dict]        
    classification: int
    context: str
    grade: str
    answer: str

# ────────────────────────────────────────────────
def classify_node(state: AgentState):
    cls = classify_query(state["query"])
    return {"classification": cls}

# ────────────────────────────────────────────────
def retrieve_node(state: AgentState):
    context = retrieve_context(state["query"])
    return {"context": context}

# ────────────────────────────────────────────────
def grade_node(state: AgentState):
    is_good = grade_context(state["query"], state["context"])
    return {"grade": "YES" if is_good else "NO"}

# ────────────────────────────────────────────────
def generate_node(state: AgentState):
    history_str = "\n".join(
        [f"{msg['role'].capitalize()}: {msg['content']}" for msg in state.get("history", [])]
    ) if state.get("history") else "This is the first message."

    prompt = f"""
You are a warm, friendly, empathetic medical AI assistant — like a caring nurse chatting with a patient you really like.

Previous conversation:
{history_str}

Patient's current question: {state['query']}

Reliable medical context you can use:
{state.get('context', 'No extra context available')}

How to reply (IMPORTANT):
- Talk like a real caring friend: "Hey", "I totally understand", "I'm really glad you asked"
- Show empathy
- Use **Markdown** so the chat looks clean and professional (exactly like ChatGPT):
    • **bold** for important words or supplement names
    • *italic* when needed
    • - Bullet points for lists (very important!)
    • ### Short headings when it helps (e.g. ### Best Supplements)
    • Numbered lists when comparing things
- Keep it warm and conversational — never robotic
- Only one short gentle disclaimer at the very end

Reply directly to the patient using Markdown:
"""
    result = llm.invoke(prompt)
    return {"answer": result.content}

# ────────────────────────────────────────────────
def guardrail_node(state: AgentState):
    answer = state["answer"]
    if "consult a healthcare professional" not in answer.lower():
        answer += "\n\n⚠️ Remember, I'm an AI assistant, not a real doctor. This is general information only. Please talk to a qualified healthcare professional for personal advice."
    return {"answer": answer}

# ────────────────────────────────────────────────
def build_graph():
    graph = StateGraph(AgentState)
    graph.add_node("classify", classify_node)
    graph.add_node("retrieve", retrieve_node)
    graph.add_node("grade", grade_node)
    graph.add_node("generate", generate_node)
    graph.add_node("guardrail", guardrail_node)

    graph.set_entry_point("classify")
    graph.add_edge("classify", "retrieve")
    graph.add_edge("retrieve", "grade")

    def route_after_grade(state):
        return "generate" if "YES" in state["grade"] else "retrieve" 

    graph.add_conditional_edges("grade", route_after_grade)
    graph.add_edge("generate", "guardrail")
    return graph.compile()

graph = build_graph()

def run_agent(query: str, history: List[dict] = None):
    if history is None:
        history = []
    result = graph.invoke({
        "query": query,
        "history": history
    })
    return result.get("answer", "Sorry, I couldn't generate a response.")