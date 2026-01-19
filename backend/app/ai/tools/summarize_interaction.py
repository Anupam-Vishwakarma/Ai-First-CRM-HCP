import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

# -------------------------------------------------
# TOOL 4 — Summarize Interaction
# -------------------------------------------------
# - Generates CRM-ready professional summary
# - Uses Groq LLM (Task-required model)
# -------------------------------------------------

load_dotenv()

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    temperature=0,
    api_key=os.getenv("GROQ_API_KEY"),
)


def summarize_interaction(data: dict) -> str:
    """
    Generate a concise, professional CRM summary
    from structured interaction data.

    Output:
    - 2–3 lines
    - Professional tone
    - Suitable for CRM records
    """

    prompt = f"""
You are an AI assistant for an AI-first pharmaceutical CRM system.

Using the structured interaction data below, generate a
concise and professional CRM summary (2–3 lines).

Structured Data:
{data}

Guidelines:
- Professional
- Business-focused
- CRM-ready
- No emojis
- No bullet points
"""

    response = llm.invoke(prompt)
    return response.content.strip()
