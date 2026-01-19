from log_interaction import log_interaction_payload

extracted_data = {
    "doctor_name": "Dr. Sharma",
    "specialization": None,
    "medicines": ["Metformin"],
    "sentiment": "positive",
    "discussion_points": ["Metformin for diabetes"],
    "follow_up_date": "next week"
}

summary = (
    "Met with Dr. Sharma to discuss Metformin for diabetes treatment. "
    "The interaction was positive, with a follow-up planned for next week."
)

payload = log_interaction_payload(
    user_id="mr_123",
    extracted_data=extracted_data,
    summary=summary
)

print(payload)
