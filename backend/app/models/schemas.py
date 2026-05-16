from pydantic import BaseModel, Field
from typing import List

class InternshipAnalysisRequest(BaseModel):
    description: str = Field(..., description="The full text of the internship offer or message.")
    
class AnalysisResponse(BaseModel):
    risk_score: int = Field(..., description="Risk score from 0 (safe) to 100 (definite scam).")
    confidence_score: int = Field(..., description="AI confidence score from 0 to 100.")
    scam_categories: List[str] = Field(default_factory=list, description="List of scam types detected (e.g., 'Advance Fee', 'Phishing').")
    reasoning: str = Field(..., description="Detailed explanation of the analysis.")
    suspicious_phrases: List[str] = Field(default_factory=list, description="List of exact suspicious phrases found.")
    recommendation: str = Field(..., description="Actionable recommendation for the student.")

class DocumentUploadResponse(BaseModel):
    filename: str
    chunks_processed: int
    message: str
