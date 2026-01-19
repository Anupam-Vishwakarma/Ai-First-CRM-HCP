from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.db.database import get_db
from app.models.interaction import Interaction

router = APIRouter()


@router.get("/analytics")
def get_qms_analytics(db: Session = Depends(get_db)):
    total_interactions = db.query(func.count(Interaction.id)).scalar()

    follow_up_required = (
        db.query(func.count(Interaction.id))
        .filter(Interaction.follow_up_required == True)
        .scalar()
    )

    no_follow_up = total_interactions - follow_up_required

    # Interaction Type Breakdown
    interaction_types = (
        db.query(
            Interaction.interaction_type,
            func.count(Interaction.id)
        )
        .group_by(Interaction.interaction_type)
        .all()
    )

    interaction_type_breakdown = {
        interaction_type: count
        for interaction_type, count in interaction_types
    }

    # Sentiment Breakdown (derived from notes)
    positive = db.query(func.count(Interaction.id)) \
        .filter(Interaction.notes.ilike("%positive%")) \
        .scalar()

    negative = db.query(func.count(Interaction.id)) \
        .filter(Interaction.notes.ilike("%negative%")) \
        .scalar()

    neutral = total_interactions - positive - negative

    sentiment_breakdown = {
        "positive": positive,
        "neutral": neutral,
        "negative": negative
    }

    return {
        "total_interactions": total_interactions,
        "follow_up_required": follow_up_required,
        "no_follow_up": no_follow_up,
        "interaction_type_breakdown": interaction_type_breakdown,
        "sentiment_breakdown": sentiment_breakdown
    }
