from langgraph.graph import StateGraph
from typing import TypedDict, Optional


class AgentState(TypedDict):
    user_id: str
    raw_input: str
    intent: Optional[str]
    extracted_data: Optional[dict]
    summary: Optional[str]


def build_agent():
    graph = StateGraph(AgentState)
    return graph
