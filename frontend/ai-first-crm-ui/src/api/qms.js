const API_BASE = "http://127.0.0.1:8000";

/**
 * Fetch QMS summary analytics
 * - Fully dynamic
 * - Backend-driven
 * - No hardcoding
 */
export async function fetchQMSSummary() {
  const res = await fetch(`${API_BASE}/qms/summary`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    let message = "Failed to fetch QMS summary";
    try {
      const err = await res.json();
      message = err.detail || message;
    } catch (_) {}
    throw new Error(message);
  }

  return res.json();
}
