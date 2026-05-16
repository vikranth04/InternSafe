from fastapi import APIRouter, UploadFile, File, HTTPException
from app.models.schemas import InternshipAnalysisRequest, AnalysisResponse
from app.services.analyzer import analyze_internship
from app.rag.document_processor import save_upload_file, load_and_chunk_document
from app.rag.retriever import add_documents_to_store

router = APIRouter()

@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_endpoint(request: InternshipAnalysisRequest):
    """
    Analyzes an internship description and returns a risk score and reasoning.
    """
    try:
        response = analyze_internship(request.description)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/upload", response_model=AnalysisResponse)
async def upload_document(file: UploadFile = File(...)):
    """
    Uploads a document (PDF/TXT), chunks it, stores it in ChromaDB for RAG,
    and then analyzes it for scams.
    """
    if not (file.filename.endswith(".pdf") or file.filename.endswith(".txt")):
        raise HTTPException(status_code=400, detail="Only PDF and TXT files are supported.")
        
    try:
        # 1. Save file locally
        file_path = await save_upload_file(file)
        
        # 2. Parse and chunk
        chunks = load_and_chunk_document(file_path)
        
        # 3. Store in vector DB
        add_documents_to_store(chunks)
        
        # 4. Extract full text and analyze
        full_text = "\n".join([chunk.page_content for chunk in chunks])
        analysis_result = analyze_internship(full_text)
        
        return analysis_result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process document: {str(e)}")
