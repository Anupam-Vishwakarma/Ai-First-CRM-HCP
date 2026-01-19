from sqlalchemy.orm import Session
from app.models.interaction import Interaction


def get_qms_summary(db: Session):
    interactions = db.query(Interaction).all()

    total = len(interactions)

    interaction_types = {
        "in_person": 0,
        "call": 0,
        "virtual": 0,
    }

    follow_up = {
        "required": 0,
        "not_required": 0,
    }

    sentiments = {
        "positive": 0,
        "neutral": 0,
        "negative": 0,
    }

    for i in interactions:
        # -------- Interaction Type --------
        itype = i.interaction_type.lower()
        if "person" in itype:
            interaction_types["in_person"] += 1
        elif "call" in itype:
            interaction_types["call"] += 1
        elif "virtual" in itype:
            interaction_types["virtual"] += 1

        # -------- Follow-up --------
        if i.follow_up_required:
            follow_up["required"] += 1
        else:
            follow_up["not_required"] += 1

        # -------- Sentiment (light heuristic) --------
        notes = (i.notes or "").lower()

        if any(w in notes for w in ["positive", "good", "satisfied", "interested"]):
            sentiments["positive"] += 1
        elif any(w in notes for w in ["negative", "concern", "issue", "problem"]):
            sentiments["negative"] += 1
        else:
            sentiments["neutral"] += 1

    return {
        "total_interactions": total,
        "interaction_types": interaction_types,
        "follow_up": follow_up,
        "sentiments": sentiments,
    }
