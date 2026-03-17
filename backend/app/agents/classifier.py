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

def classify_query(query):

    prompt = f"""
    Classify the query:

    1 Personal patient data
    2 Disease explanation
    3 Complex medical reasoning

    Query: {query}
    """

    result = llm.invoke(prompt)

    return result.content