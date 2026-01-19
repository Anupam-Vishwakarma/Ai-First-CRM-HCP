from fastapi import APIRouter, HTTPException
from app.schemas.interaction import (
    LogInteractionRequest,
    LogInteractionResponse
)
from app.services.ai_service import run_log_interaction

router = APIRouter(tags=["AI"])



@router.post(
    "/log-interaction",
    response_model=LogInteractionResponse,
    summary="Log HCP interaction using AI agent"
)
def log_interaction(req: LogInteractionRequest):
    try:
        result = run_log_interaction(
            user_id=str(req.user_id),
            input_text=req.input_text
        )

        if not result:
            raise ValueError("AI agent returned empty output")

        return {"data": result}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
