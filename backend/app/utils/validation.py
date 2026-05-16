import sys
from app.core.config import settings

def validate_environment():
    """
    Validates that necessary environment variables are setup correctly.
    This prevents the app from starting if it's misconfigured.
    """
    if not settings.GEMINI_API_KEY:
        print("\n" + "="*50)
        print("[CRITICAL ERROR] GEMINI_API_KEY is missing!")
        print("Please add your Gemini API Key to the backend/.env file.")
        print("Example: GEMINI_API_KEY=AIzaSy...")
        print("="*50 + "\n")
        sys.exit(1)
    
    print("[INFO] Environment validated. Gemini API Key is present.")
