from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.schemas.interaction import (
    InteractionCreate,
    InteractionResponse
)
from app.db.database import get_db
from app.models.interaction import Interaction

router = APIRouter(tags=["Interactions"])


@router.post(
    "/",
    response_model=InteractionResponse,
    summary="Save confirmed CRM interaction"
)
def create_interaction(
    payload: InteractionCreate,
    db: Session = Depends(get_db)
):
    try:
        interaction = Interaction(
            doctor_name=payload.doctor_name,
            specialization=payload.specialization,
            interaction_type=payload.interaction_type,
            products=",".join(payload.products) if payload.products else None,
            follow_up_required=payload.follow_up_required,
            follow_up_date=payload.follow_up_date,
            notes=payload.notes
        )

        db.add(interaction)
        db.commit()
        db.refresh(interaction)

        return {
            "id": interaction.id,
            "message": "Interaction saved successfully"
        }

    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Database error while saving interaction"
        )


@router.get(
    "/",
    summary="Fetch all CRM interactions"
)
def get_interactions(db: Session = Depends(get_db)):
    interactions = db.query(Interaction).order_by(Interaction.id.desc()).all()

    return [
        {
            "id": str(i.id),
            "doctorName": i.doctor_name,
            "specialization": i.specialization,
            "interactionType": i.interaction_type,
            "products": i.products.split(",") if i.products else [],
            "followUpRequired": i.follow_up_required,
            "followUpDate": i.follow_up_date.isoformat() if i.follow_up_date else None,
            "notes": i.notes,
        }
        for i in interactions
    ]
