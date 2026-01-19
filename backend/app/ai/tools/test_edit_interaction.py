from edit_interaction import edit_interaction_payload

updates = {
    "sentiment": "neutral",
    "follow_up_date": "next month"
}

payload = edit_interaction_payload(
    interaction_id="interaction_456",
    updated_fields=updates
)

print(payload)
