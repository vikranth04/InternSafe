import os
from langchain_google_genai import ChatGoogleGenerativeAI
from app.core.config import settings

# Force the library to use the stable v1 API instead of the deprecated v1beta
os.environ["GOOGLE_API_VERSION"] = "v1"

def get_llm():
    """
    Returns the initialized Gemini LLM instance.
    We use gemini-flash-latest which guarantees we always hit the current active model.
    """
    llm = ChatGoogleGenerativeAI(
        model="gemini-flash-latest", 
        google_api_key=settings.GEMINI_API_KEY,
        temperature=0.2 # Lower temperature for analytical and consistent scam detection
    )
    return llm
