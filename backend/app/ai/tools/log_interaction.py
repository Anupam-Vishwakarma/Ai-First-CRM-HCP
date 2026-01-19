from typing import Dict

# -------------------------------------------------
# TOOL 5 — Log Interaction Payload
# -------------------------------------------------
# Backend FINAL normalized schema
# -------------------------------------------------


def log_interaction_payload(
    user_id: str,
    extracted_data: Dict,
    summary: str
) -> Dict:

    interaction_type = extracted_data.get("interaction_type") or "In-Person Visit"

    specialization = extracted_data.get("specialization")
    if specialization:
        specialization = specialization.strip().lower()

    return {
        "doctor_name": extracted_data.get("doctor_name") or "Unknown Doctor",
        "specialization": specialization,
        "interaction_type": interaction_type,
        "medicines": extracted_data.get("medicines", []),
        "follow_up_date": extracted_data.get("follow_up_date"),
        "summary": summary,
    }
