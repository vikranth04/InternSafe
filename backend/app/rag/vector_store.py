import os
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings

# Initialize Local Embeddings (bypasses Google API issues entirely)
# This uses a fast, lightweight local model that is perfect for this project
embeddings = HuggingFaceEmbeddings(
    model_name="all-MiniLM-L6-v2"
)

# Path to our local ChromaDB storage
CHROMA_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(__file__))), 
    ".chroma_db"
)

def get_vector_store() -> Chroma:
    """
    Returns the Chroma vector store instance connected to our local persist directory.
    """
    vector_store = Chroma(
        collection_name="internships",
        embedding_function=embeddings,
        persist_directory=CHROMA_DIR
    )
    return vector_store
