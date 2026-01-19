from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.interactions import router as interaction_router
from app.routes.ai import router as ai_router
from app.routes.qms import router as qms_router  # 👈 NEW
from app.db.database import Base, engine
from app.models import interaction  # model register


app = FastAPI(
    title="AI-First CRM API",
    description="Backend for AI-first CRM HCP Module using FastAPI + LangGraph",
    version="1.0.0",
)

# ---------------- CORS ----------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- ROUTERS ----------------
app.include_router(
    interaction_router,
    prefix="/interactions",
    tags=["Interactions"]
)

app.include_router(
    ai_router,
    prefix="/ai",
    tags=["AI"]
)

app.include_router(
    qms_router,
    prefix="/qms",
    tags=["QMS"]
)

# ---------------- HEALTH CHECK ----------------
@app.get("/", tags=["Health"])
def root():
    return {
        "status": "ok",
        "service": "AI-First CRM Backend",
        "agent": "LangGraph HCP Agent",
    }
