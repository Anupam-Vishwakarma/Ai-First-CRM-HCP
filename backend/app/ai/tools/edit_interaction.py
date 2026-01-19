from typing import Dict

# -------------------------------------------------
# TOOL — Edit Interaction Payload
# -------------------------------------------------
# - Handles modification of existing CRM interactions
# - Used in EDIT_INTERACTION path of LangGraph agent
# -------------------------------------------------


def edit_interaction_payload(
    interaction_id: str,
    updated_fields: Dict
) -> Dict:
    """
    Prepare payload for updating an existing CRM interaction.

    This tool is invoked when the LangGraph agent
    detects an EDIT_INTERACTION intent.

    Only modified fields are included in the payload.
    """

    return {
        "interaction_id": interaction_id,
        "updated_fields": updated_fields,
    }
