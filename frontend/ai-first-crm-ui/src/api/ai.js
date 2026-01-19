const API_BASE = "http://127.0.0.1:8000";

export async function runAIInteraction({ userId, inputText }) {
  const res = await fetch(`${API_BASE}/ai/log-interaction`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: userId,        // ✅ backend schema match
      input_text: inputText,  // ✅ backend schema match
    }),
  });

  if (!res.ok) {
    let err = {};
    try {
      err = await res.json();
    } catch {}
    throw new Error(err.detail || "AI interaction failed");
  }

  const json = await res.json();

  console.log("🟠 [runAIInteraction] raw response:", json);

  return json.data; // ✅ backend returns { data: result }
}
