from app.ai.agent.hcp_agent import build_hcp_agent


agent = build_hcp_agent()

input_state = {
    "user_id": "mr_123",
    "raw_input": "Met Dr Sharma, discussed Metformin, positive response, follow up next week",
    "intent": None,
    "extracted_data": None,
    "summary": None,
    "final_output": None
}

result = agent.invoke(input_state)

print(result["final_output"])
