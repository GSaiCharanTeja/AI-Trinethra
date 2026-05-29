from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import json
import re

# -----------------------------
# Load DT Files
# -----------------------------

with open("context.md", "r", encoding="utf-8") as f:
    context_data = f.read()

with open("rubric.json", "r", encoding="utf-8") as f:
    content = f.read()

print(content)

rubric_data = json.loads(content)

with open("sample-transcripts.json", "r", encoding="utf-8") as f:
    sample_data = json.load(f)

# -----------------------------
# FastAPI App
# -----------------------------

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Models
# -----------------------------

class TranscriptRequest(BaseModel):
    transcript: str

# -----------------------------
# Routes
# -----------------------------

@app.get("/")
def home():
    return {
        "message": "DT Fellow Assessment Backend Running"
    }

@app.get("/samples")
def get_samples():
    return sample_data

# -----------------------------
# Analysis Endpoint
# -----------------------------

@app.post("/analyze")
def analyze(data: TranscriptRequest):

    prompt = f"""
You are an expert DT Fellow evaluator.

You MUST use the supplied CONTEXT and RUBRIC.

CONTEXT:
{context_data}

RUBRIC:
{json.dumps(rubric_data)}

IMPORTANT RULES:

1. Distinguish Layer 1 Execution vs Layer 2 Systems Building.
2. Apply the critical 6 vs 7 boundary.
3. Map evidence to DT KPIs.
4. Identify missing assessment dimensions.
5. Detect supervisor biases.
6. Use only transcript evidence.
7. Do NOT hallucinate.
8. Return VALID JSON ONLY.
9. No explanation outside JSON.

Return EXACTLY this structure:

{{
  "score": {{
    "value": 0,
    "label": "",
    "band": "",
    "justification": "",
    "confidence": ""
  }},
  "evidence": [
    {{
      "quote": "",
      "signal": "positive",
      "dimension": "",
      "interpretation": ""
    }}
  ],
  "kpiMapping": [
    {{
      "kpi": "",
      "evidence": "",
      "systemOrPersonal": ""
    }}
  ],
  "gaps": [
    {{
      "dimension": "",
      "detail": ""
    }}
  ],
  "followUpQuestions": [
    {{
      "question": "",
      "targetGap": "",
      "lookingFor": ""
    }}
  ]
}}

Transcript:
{data.transcript}
"""

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3.2",
            "prompt": prompt,
            "stream": False
        }
    )

    result = response.json()["response"]

    print("\n========== OLLAMA RESPONSE ==========\n")
    print(result)
    print("\n=====================================\n")

    try:
        return json.loads(result)

    except Exception:

        try:
            match = re.search(
                r'\{.*\}',
                result,
                re.DOTALL
            )

            if match:
                return json.loads(match.group())

        except Exception as e:
            print("JSON Parse Error:", e)

        return {
            "error": "Failed to parse JSON",
            "raw_output": result
        }