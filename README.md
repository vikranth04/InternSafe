InternSafe AI
An enterprise-grade, AI-powered platform designed to detect fraudulent internship offers and protect students from employment scams.

Overview
InternSafe AI is a full-stack SaaS application that leverages Retrieval-Augmented Generation (RAG) and the Google Gemini Large Language Model (LLM) to analyze job descriptions, offer letters, and recruitment emails. 

By cross-referencing user inputs against a database of known phishing templates and scam indicators, InternSafe AI provides a definitive 0-100 Risk Score, highlights suspicious phrases, and gives actionable recommendations to the user.

Key Features
* Document Analysis (PDF, DOCX, TXT): Instantly extract text from uploaded offer letters for secure scanning.
* Raw Text Analysis: Paste emails or job descriptions directly into the engine.
* RAG Vector Search: Uses ChromaDB to cross-reference your text against thousands of known employment scams.
* Gemini LLM Integration: Advanced contextual analysis to detect psychological manipulation, fake urgency, and advance fee requests.
* Real-Time Risk Dashboard: Beautifully animated risk meters, confidence bars, and threat category badges.
* Premium UI: Built with React and Tailwind CSS for a stunning, responsive, and animated user experience.

Technology Stack
Frontend: React.js (via Vite), Tailwind CSS, Lucide React, Axios
Backend: FastAPI (Python), Google Gemini API, LangChain, ChromaDB, HuggingFace embeddings

End-to-End Setup Guide
Follow these steps to get the project running on your local machine.

1. Prerequisites
Node.js (v18 or higher)
Python (v3.9 or higher)
Google Gemini API Key

2. Backend Setup
Open a terminal and navigate to the backend directory:
cd backend

Step A: Create and activate a virtual environment
For Windows:
python -m venv venv
venv\Scripts\activate

For Mac/Linux:
python3 -m venv venv
source venv/bin/activate

Step B: Install Dependencies
pip install -r requirements.txt

Step C: Environment Variables
Create a .env file in the backend directory and add your API key:
GEMINI_API_KEY="your_actual_api_key_here"

Step D: Start the Server
uvicorn main:app --reload

3. Frontend Setup
Open a new terminal and navigate to the frontend directory:
cd frontend

Step A: Install Dependencies
npm install

Step B: Start the Development Server
npm run dev

The frontend will now be running. Vite will automatically proxy API requests to your local FastAPI backend.

How The Architecture Works
1. Data Extraction: The user uploads a document or pastes text. The FastAPI backend extracts and sanitizes the raw text.
2. Chunking & Vectorization: The text is split into chunks using LangChain and converted into mathematical embeddings via HuggingFace.
3. RAG Vector Search: The embeddings are queried against our local ChromaDB to find similar historical scams or red flags.
4. Gemini LLM Analysis: Google's Gemini AI reads the context and identifies manipulation, calculating a rigorous threat analysis.
5. Risk Dashboard Rendering: The React frontend animates a definitive 0-100 Risk Score, threat category badges, and actionable recommendations.

Deployment
Deploying the Backend (Railway/Render)
1. Ensure your requirements.txt is up to date.
2. Push the backend code to GitHub.
3. Connect your repository to Railway or Render.
4. Set the GEMINI_API_KEY in the platform's Environment Variables settings.
5. Set the Start Command to: uvicorn main:app --host 0.0.0.0 --port $PORT

Deploying the Frontend (Vercel)
1. Push the frontend code to GitHub.
2. Import the project into Vercel.
3. Vercel will automatically detect the Vite framework.
4. Open the vite.config.js or vercel.json and ensure the proxy rules map /api to your live deployed backend URL.
5. Deploy!


