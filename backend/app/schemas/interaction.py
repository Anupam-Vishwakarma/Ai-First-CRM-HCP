from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Union, Any
from datetime import date


# =================================================
# CREATE INTERACTION (Manual / Confirmed Save)
# =================================================
class InteractionCreate(BaseModel):
    doctor_name: str = Field(..., example="Dr. Sharma")
    specialization: Optional[str] = Field(None, example="Diabetologist")
    interaction_type: str = Field(..., example="In-Person Visit")
    products: List[str] = Field(default_factory=list, example=["Metformin"])
    follow_up_required: bool = Field(False, example=True)
    follow_up_date: Optional[date] = Field(None, example="2026-01-25")
    notes: Optional[str] = Field(
        None,
        example="Discussed Metformin. Doctor showed positive interest."
    )


class InteractionResponse(BaseModel):
    id: int
    message: str

    # 🔧 REQUIRED for SQLAlchemy ORM → Pydantic
    model_config = {
        "from_attributes": True
    }


# =================================================
# AI → LOG INTERACTION
# =================================================
class LogInteractionRequest(BaseModel):
    user_id: Union[str, int] = Field(..., example="mr_123")
    input_text: str = Field(
        ...,
        example="Met Dr Sharma, discussed Metformin, positive response"
    )


class LogInteractionResponse(BaseModel):
    data: Dict[str, Any]
