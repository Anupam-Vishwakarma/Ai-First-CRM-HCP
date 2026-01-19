from summarize_interaction import summarize_interaction

data = {
    "doctor_name": "Dr. Sharma",
    "specialization": None,
    "medicines": ["Metformin"],
    "sentiment": "positive",
    "discussion_points": ["Metformin for diabetes"],
    "follow_up_date": "next week"
}

print(summarize_interaction(data))
