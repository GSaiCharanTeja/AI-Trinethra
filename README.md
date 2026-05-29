# Trinethra AI

AI-powered Fellow Assessment Tool

## Features

- Transcript Analysis
- Evidence Extraction
- DT Rubric-Based Scoring
- KPI Mapping
- Gap Analysis
- Follow-up Questions
- Human Review Support

## Tech Stack

Frontend:
- React
- Axios

Backend:
- FastAPI
- Ollama (Llama 3.2)

## Hallucination Controls

- Context grounding using context.md
- Rubric-based evaluation
- Structured JSON output
- Evidence-first reasoning
- Human Review Required

## Run Frontend

npm install
npm run dev

## Run Backend

pip install -r requirements.txt
uvicorn main:app --reload