import json
from langchain_core.prompts import ChatPromptTemplate
from app.services.llm_service import get_llm
from app.rag.retriever import retrieve_relevant_context
from app.models.schemas import AnalysisResponse

# We define a strict system prompt to force the LLM to output valid JSON
SYSTEM_PROMPT = """
You are an expert Cybersecurity and HR analyst for "InternShield AI". 
Your job is to analyze internship offers, emails, and job descriptions to detect potential scams.

You will be provided with:
1. The user's input (internship description).
2. Retrieved context (known scam patterns or previous analysis from our database).

Your goal is to evaluate the input and output your analysis STRICTLY as a JSON object with the following schema:
{{
    "risk_score": <integer from 0 to 100, where 100 is highly likely a scam>,
    "confidence_score": <integer from 0 to 100 representing how confident you are in this analysis>,
    "scam_categories": ["<category1>", "<category2>"],
    "reasoning": "<detailed string explaining why>",
    "suspicious_phrases": ["<phrase1>", "<phrase2>"],
    "recommendation": "<string with actionable advice>"
}}

Look out for red flags such as:
- Asking for payment, banking info, or wire transfers.
- Sending a check to buy equipment.
- Unprofessional email addresses (e.g., gmail/yahoo for a corporate role).
- Extremely vague job descriptions with high pay.
- Urgent or pressuring language.

Context from database:
{context}

Analyze the following internship offer:
{internship_description}
"""

def analyze_internship(description: str) -> AnalysisResponse:
    """
    Core logic to analyze an internship description using RAG and Gemini.
    """
    # 1. Retrieve relevant context from ChromaDB
    context = retrieve_relevant_context(description)
    
    # 2. Setup LLM and Prompt
    llm = get_llm()
    prompt = ChatPromptTemplate.from_template(SYSTEM_PROMPT)
    
    # 3. Create Chain
    chain = prompt | llm
    
    # 4. Execute Chain
    response = chain.invoke({
        "context": context,
        "internship_description": description
    })
    
    # 5. Parse JSON output
    content = response.content
    
    # Newer versions of the SDK sometimes return a list of content blocks instead of a string
    if isinstance(content, list):
        text_parts = []
        for part in content:
            if isinstance(part, dict) and "text" in part:
                text_parts.append(part["text"])
            elif isinstance(part, str):
                text_parts.append(part)
        content = " ".join(text_parts)
        
    content = content.strip()
    # Remove markdown code blocks if the LLM adds them
    if content.startswith("```json"):
        content = content[7:-3].strip()
    elif content.startswith("```"):
        content = content[3:-3].strip()
        
    try:
        parsed_data = json.loads(content)
        return AnalysisResponse(**parsed_data)
    except Exception as e:
        # Fallback in case of parsing error
        return AnalysisResponse(
            risk_score=50,
            confidence_score=0,
            scam_categories=["Error"],
            reasoning=f"Failed to parse LLM response correctly. Error: {str(e)}",
            suspicious_phrases=[],
            recommendation="Please review the description manually due to an internal error."
        )
