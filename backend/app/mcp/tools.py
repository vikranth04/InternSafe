from typing import Dict, Any
from app.services.analyzer import analyze_internship
from app.rag.retriever import retrieve_relevant_context

def mcp_analyze_tool(description: str) -> Dict[str, Any]:
    """
    MCP Analysis Tool: Analyzes internship text for scams.
    This can be hooked directly into an MCP server.
    """
    result = analyze_internship(description)
    return result.model_dump()

def mcp_retrieve_tool(query: str) -> str:
    """
    MCP Retrieval Tool: Retrieves known scam patterns or context.
    """
    return retrieve_relevant_context(query)

def mcp_document_tool(file_path: str) -> str:
    """
    MCP Document Tool: Lightweight tool to ingest local files.
    """
    from app.rag.document_processor import load_and_chunk_document
    from app.rag.retriever import add_documents_to_store
    
    try:
        chunks = load_and_chunk_document(file_path)
        add_documents_to_store(chunks)
        return f"Processed {len(chunks)} chunks from {file_path}."
    except Exception as e:
        return f"Error processing document: {str(e)}"
