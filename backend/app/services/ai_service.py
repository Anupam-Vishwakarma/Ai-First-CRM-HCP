from app.ai.agent.hcp_agent import build_hcp_agent

_agent = None


def get_agent():
    global _agent
    if _agent is None:
        _agent = build_hcp_agent()
    return _agent


def run_log_interaction(user_id: str, input_text: str) -> dict:
    agent = get_agent()

    state = {
        "user_id": user_id,
        "raw_input": input_text,
        "intent": None,
        "extracted_data": None,
        "sentiment": None,
        "summary": None,
        "final_output": None,
    }

    result = agent.invoke(state)
    final = result.get("final_output")

    # -------------------------------
    # 🛡️ SAFE FALLBACK (REAL FAILURE ONLY)
    # -------------------------------
    if not final or not isinstance(final, dict):
        return {
            "doctor_name": "Unknown Doctor",
            "specialization": None,
            "interaction_type": "In-Person Visit",
            "medicines": [],
            "follow_up_date": None,
            "summary": input_text,
        }

    # -------------------------------
    # ✅ PASS THROUGH (NO KEY MAGIC)
    # -------------------------------
    print("🟣 [ai_service] FINAL FROM AGENT:", final)
    
    return final
