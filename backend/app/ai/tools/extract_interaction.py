import json
import re
import os
from typing import Dict
from dotenv import load_dotenv
from langchain_groq import ChatGroq

# -------------------------------------------------
# TOOL 2 — Extract Interaction Fields
# -------------------------------------------------

load_dotenv()

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
)


def extract_interaction(raw_text: str) -> Dict:
    print("🟡 [extract_interaction] RAW INPUT:", raw_text)

    prompt = f"""
You are an AI assistant for an AI-first pharmaceutical CRM system.

Extract structured CRM data from the interaction notes below.

Interaction Notes:
\"\"\"{raw_text}\"\"\"

Return ONLY valid JSON with these keys:
- doctor_name (string or null)
- specialization (string or null)
- interaction_type (one of: "In-Person Visit", "Call", "Virtual")
- medicines (array of strings)
- discussion_points (array of strings)
- follow_up_date (string YYYY-MM-DD or null)

Rules:
- Infer interaction_type from phrases like:
  - "met", "in person" → In-Person Visit
  - "call", "phone" → Call
  - "video", "virtual", "online" → Virtual
- Infer specialization from context:
  - heart, cholesterol → cardiology / heart health
  - diabetes → diabetes management / endocrinology
  - stomach, GERD, acidity → gastroenterology

Do not include any explanation or extra text.
"""

    response = llm.invoke(prompt)
    print("🟡 [extract_interaction] LLM RAW RESPONSE:", response.content)

    content = response.content.strip()
    match = re.search(r"\{.*\}", content, re.DOTALL)

    if not match:
        raise ValueError("Failed to extract valid JSON from LLM response")

    data = json.loads(match.group())

    print("🟡 [extract_interaction] PARSED JSON:", data)
    return data
