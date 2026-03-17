import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI

# Load env variables
load_dotenv()

# Initialize LLM with API key
llm = ChatGoogleGenerativeAI(
    model="gemini-1.5-flash",
    google_api_key=os.getenv("GOOGLE_API_KEY")
)


def grade_context(query, context):

    prompt = f"""
    Query: {query}

    Context: {context}

    Evaluate:

    - relevance
    - medical accuracy risk
    - hallucination risk

    Respond YES or NO if usable.
    """

    result = llm.invoke(prompt)

    return result.content