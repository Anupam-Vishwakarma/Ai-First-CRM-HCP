import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

# -------------------------------------------------
# TOOL 3 — Sentiment Analysis
# -------------------------------------------------
# - Uses Groq LLM
# - Model aligned with Task requirement
# -------------------------------------------------

load_dotenv()

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    temperature=0,
    api_key=os.getenv("GROQ_API_KEY"),
)


def analyze_sentiment(text: str) -> str:
    """
    Analyze the sentiment of the Healthcare Professional (HCP)
    based on interaction notes.

    Returns one of:
    - Positive
    - Neutral
    - Negative
    """

    prompt = f"""
You are an AI assistant for a pharmaceutical CRM system.

Analyze the sentiment of the healthcare professional
based on the interaction text below.

Interaction Text:
\"\"\"{text}\"\"\"

Return ONLY one word from:
Positive, Neutral, Negative
"""

    response = llm.invoke(prompt)
    return response.content.strip()
