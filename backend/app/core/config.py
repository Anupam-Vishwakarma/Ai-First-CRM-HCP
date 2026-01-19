import os
from dotenv import load_dotenv

# -------------------------------------------------
# Core Configuration
# -------------------------------------------------
# Centralized config for:
# - Project metadata
# - LLM configuration
# - Database configuration (future-ready)
# -------------------------------------------------

load_dotenv()

# ---------------- PROJECT ----------------
PROJECT_NAME = "AI-First CRM"
PROJECT_DESCRIPTION = "AI-first CRM HCP Module using FastAPI + LangGraph"
PROJECT_VERSION = "1.0.0"

# ---------------- ENV ----------------
ENV = os.getenv("ENV", "development")

# ---------------- LLM (Groq) ----------------
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

# Task-required primary model
GROQ_PRIMARY_MODEL = "gemma2-9b-it"

# Optional fallback / context model
GROQ_FALLBACK_MODEL = "llama-3.3-70b-versatile"

LLM_TEMPERATURE = 0

# ---------------- DATABASE (FUTURE) ----------------
# NOTE:
# For Task-1, in-memory storage is acceptable.
# These are added to show production awareness.

DB_TYPE = os.getenv("DB_TYPE", "postgres")  # postgres | mysql
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_NAME = os.getenv("DB_NAME", "crm_db")
DB_USER = os.getenv("DB_USER", "crm_user")
DB_PASSWORD = os.getenv("DB_PASSWORD", "password")

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    f"{DB_TYPE}://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)
