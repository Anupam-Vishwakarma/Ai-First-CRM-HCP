const API_BASE = "http://127.0.0.1:8000";

export async function saveInteraction(payload) {
  const res = await fetch(`${API_BASE}/interactions/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Failed to save interaction");
  }

  return res.json();
}

export async function fetchInteractions() {
  const res = await fetch(`${API_BASE}/interactions/`);

  if (!res.ok) {
    throw new Error("Failed to fetch interactions");
  }

  return res.json();
}
