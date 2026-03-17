from langgraph.graph import StateGraph
from typing import TypedDict
from app.rag.retriever import retrieve_context
from app.rag.grader import grade_context
from langchain_google_genai import ChatGoogleGenerativeAI
from app.rag.retriever import retrieve_context
from app.db.session import SessionLocal

llm = ChatGoogleGenerativeAI(model="gemini-1.5-flash")

class AgentState(TypedDict):

    query: str
    category: str
    context: dict
    grade: str
    answer: str

def classify_node(state: AgentState):

    query = state["query"]

    prompt = f"""
    Classify this medical query:

    1. personal
    2. disease
    3. complex

    Query: {query}
    """

    result = llm.invoke(prompt)

    return {"category": result.content.strip()}

def retrieve_node(state: AgentState):

    db = SessionLocal()

    context = retrieve_context(state["query"], db)

    db.close()

    return {"context": context}

def grade_node(state: AgentState):

    prompt = f"""
    Query: {state['query']}

    Context: {state['context']}

    Is this context relevant and safe?
    Answer YES or NO.
    """

    result = llm.invoke(prompt)

    return {"grade": result.content.strip()}

def generate_node(state: AgentState):

    prompt = f"""
    Patient question: {state['query']}

    Context: {state['context']}

    Provide:
    - explanation
    - precautions
    - when to see a doctor
    """

    result = llm.invoke(prompt)

    return {"answer": result.content}

def guardrail_node(state: AgentState):

    answer = state["answer"]

    answer += "\n\n⚠️ This is not medical advice. Consult a doctor."

    return {"answer": answer}


def build_graph():

    graph = StateGraph(AgentState)

    graph.add_node("classify", classify_node)
    graph.add_node("retrieve", retrieve_node)
    graph.add_node("grade", grade_node)
    graph.add_node("generate", generate_node)
    graph.add_node("guardrail", guardrail_node)

    # Flow
    graph.set_entry_point("classify")

    graph.add_edge("classify", "retrieve")
    graph.add_edge("retrieve", "grade")

    # Conditional routing
    def route(state):

        if "NO" in state["grade"]:
            return "retrieve"   # retry
        return "generate"

    graph.add_conditional_edges(
        "grade",
        route
    )

    graph.add_edge("generate", "guardrail")

    return graph.compile()

graph = build_graph()


def run_agent(query: str, user=None, db=None):

    result = graph.invoke({
        "query": query
    })

    return result.get("answer", "No response generated")