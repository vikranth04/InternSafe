from typing import List
from langchain_core.documents import Document
from app.rag.vector_store import get_vector_store

def add_documents_to_store(chunks: List[Document]):
    """
    Adds document chunks to the Chroma vector store.
    """
    vector_store = get_vector_store()
    vector_store.add_documents(chunks)

def retrieve_relevant_context(query: str, k: int = 3) -> str:
    """
    Retrieves the most relevant document chunks for a given query.
    Returns them as a single concatenated string for the LLM prompt.
    """
    vector_store = get_vector_store()
    retriever = vector_store.as_retriever(search_kwargs={"k": k})
    
    docs = retriever.invoke(query)
    
    if not docs:
        return "No relevant background context found in database."
        
    context = "\n\n".join([doc.page_content for doc in docs])
    return context
