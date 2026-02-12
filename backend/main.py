from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import json
import re

from app.agents.crew import SDRCrew


# ================== APP ==================
app = FastAPI(
    title="SDR Prospect API",
    version="1.0.0"
)

# ================== CORS ==================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================== SCHEMAS ==================

class ProspectRequest(BaseModel):
    city: str


class Lead(BaseModel):
    company: str
    contact_email: Optional[str] = ""
    source: str


class ProspectResponse(BaseModel):
    result: List[Lead]


# ================== HELPERS ==================

def extract_json_array(text: str) -> list:
    """
    Extracts the FIRST valid JSON array from LLM output.
    Raises error if invalid or truncated.
    """
    match = re.search(r"\[[\s\S]*\]", text)

    if not match:
        raise ValueError("No JSON array found in agent output")

    try:
        return json.loads(match.group())
    except json.JSONDecodeError as e:
        raise ValueError(f"Invalid JSON structure: {e}")


# ================== ENDPOINT ==================

@app.post("/prospect", response_model=ProspectResponse)
def run_prospect_crew(payload: ProspectRequest):
    print(f"📍 Prospecting city: {payload.city}")

    crew = SDRCrew().build()

    # Raw CrewAI output (STRING)
    raw_output = crew.kickoff(inputs={"city": payload.city})
    raw_text = str(raw_output)

    # Debug (optional)
    print("🧠 RAW AGENT OUTPUT:\n", raw_text)

    try:
        leads = extract_json_array(raw_text)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Agent output error: {e}"
        )

    # Final clean JSON to frontend
    return {"result": leads}
