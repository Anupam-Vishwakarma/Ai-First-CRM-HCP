from fastapi import APIRouter
from app.schemas.interaction import (
    LogInteractionRequest,
    LogInteractionResponse
)
from app.services.ai_service import run_log_interaction

router = APIRouter(prefix="/ai", tags=["AI"])


@router.post(
    "/log-interaction",
    response_model=LogInteractionResponse
)
def log_interaction(req: LogInteractionRequest):
    result = run_log_interaction(
        user_id=req.user_id,
        input_text=req.input_text
    )
    return {"data": result}
