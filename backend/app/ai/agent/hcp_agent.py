from typing import TypedDict, Optional, Dict
from langgraph.graph import StateGraph, END

from app.ai.tools.extract_interaction import extract_interaction
from app.ai.tools.summarize_interaction import summarize_interaction
from app.ai.tools.log_interaction import log_interaction_payload
from app.ai.tools.edit_interaction import edit_interaction_payload
from app.ai.tools.sentiment_analysis import analyze_sentiment


# =================================================
# LangGraph Agent State
# =================================================
class AgentState(TypedDict):
    user_id: str
    raw_input: str

    intent: Optional[str]

    extracted_data: Optional[Dict]
    sentiment: Optional[str]
    summary: Optional[str]

    final_output: Optional[Dict]


# =================================================
# TOOL 1 — Intent Detection (SAFE VERSION)
# =================================================
def detect_intent(state: AgentState) -> AgentState:
    """
    SAFE intent detection.

    For Task-1 submission:
    - Default behavior is LOG_INTERACTION
    - EDIT_INTERACTION is only allowed when explicitly passed
      via system/UI (future enhancement)

    This prevents accidental routing caused by free-text words
    like "change", "update", etc. inside meeting notes.
    """

    # 🔒 FORCE SAFE DEFAULT
    state["intent"] = "LOG_INTERACTION"

    return state


# =================================================
# LOG INTERACTION FLOW (Primary Path)
# =================================================
def extract_node(state: AgentState) -> AgentState:
    """
    TOOL 2 — Extract structured CRM fields
    """
    state["extracted_data"] = extract_interaction(state["raw_input"])
    return state


def sentiment_node(state: AgentState) -> AgentState:
    """
    TOOL 3 — Analyze HCP sentiment
    """
    state["sentiment"] = analyze_sentiment(state["raw_input"])
    return state


def summarize_node(state: AgentState) -> AgentState:
    """
    TOOL 4 — Generate professional CRM summary
    """
    state["summary"] = summarize_interaction(
        {
            **state["extracted_data"],
            "sentiment": state["sentiment"],
        }
    )
    return state


def log_node(state: AgentState) -> AgentState:
    print("🟢 [log_node] extracted_data:", state["extracted_data"])
    print("🟢 [log_node] sentiment:", state["sentiment"])
    print("🟢 [log_node] summary:", state["summary"])

    """
    TOOL 5 — Prepare final CRM-ready payload
    """
    state["final_output"] = log_interaction_payload(
        user_id=state["user_id"],
        extracted_data=state["extracted_data"],
        summary=state["summary"],
    )

    print("🟢 [log_node] final_output:", state["final_output"])
    return state


# =================================================
# EDIT INTERACTION FLOW (FUTURE SCOPE)
# =================================================
def edit_node(state: AgentState) -> AgentState:
    """
    Placeholder for future edit flow.
    Not triggered in Task-1 submission.
    """

    state["final_output"] = edit_interaction_payload(
        interaction_id="interaction_456",
        updated_fields={
            "sentiment": "neutral"
        }
    )
    return state


# =================================================
# BUILD LANGGRAPH AGENT
# =================================================
def build_hcp_agent():
    """
    Constructs the LangGraph-powered HCP Agent.

    Current Task-1 Flow:
    intent (forced LOG) →
    extract → sentiment → summarize → log → END
    """

    graph = StateGraph(AgentState)

    # Nodes
    graph.add_node("intent", detect_intent)
    graph.add_node("extract", extract_node)
    graph.add_node("sentiment", sentiment_node)
    graph.add_node("summarize", summarize_node)
    graph.add_node("log", log_node)
    graph.add_node("edit", edit_node)

    # Entry
    graph.set_entry_point("intent")

    # Conditional routing (SAFE)
    graph.add_conditional_edges(
        "intent",
        lambda state: state["intent"],
        {
            "LOG_INTERACTION": "extract",
            "EDIT_INTERACTION": "edit",
        },
    )

    # Sequential flow
    graph.add_edge("extract", "sentiment")
    graph.add_edge("sentiment", "summarize")
    graph.add_edge("summarize", "log")
    graph.add_edge("log", END)
    graph.add_edge("edit", END)

    return graph.compile()
