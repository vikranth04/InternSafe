InternSafe AI - Backend
This directory contains the FastAPI backend for the InternSafe AI project.

Technology Stack
* FastAPI (Python)
* Google Gemini API (gemini-1.5-flash)
* LangChain
* ChromaDB
* HuggingFace embeddings (all-MiniLM-L6-v2)

Setup Instructions
1. Install Python (v3.9 or higher)
2. Open a terminal in this directory
3. Create a virtual environment: python -m venv venv
4. Activate it:
   Windows: venv\Scripts\activate
   Mac/Linux: source venv/bin/activate
5. Install dependencies: pip install -r requirements.txt
6. Create a .env file and add your GEMINI_API_KEY
7. Run the server: uvicorn main:app --reload

The backend will run at http://127.0.0.1:8000.
API documentation is available at http://127.0.0.1:8000/docs.

Architecture
1. RAG Vector Search: Uploaded documents are parsed into chunks and stored in a local ChromaDB database.
2. LLM Analysis: The backend securely proxies requests to Google Gemini to calculate risk scores and identify scam patterns.
