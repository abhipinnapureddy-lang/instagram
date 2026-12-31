import { useState } from "react";
import "./Verification.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");

export default function Verification({ demoName, onBack }) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function completeDemo() {
    setLoading(true);
    setMessage("");

    if (!API_BASE_URL) {
      setMessage("Backend URL is not configured.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/demo-complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: true })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Demo could not be completed.");
      setMessage(data.message);
    } catch (error) {
      console.error("[AuthLab] Demo completion failed:", error);
      setMessage(error instanceof Error ? error.message : "Unable to reach the demo backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="verification">
      <button onClick={onBack} className="back" type="button" aria-label="Go back">←</button>
      <div className="verification-art" aria-hidden="true">✓</div>
      <h1>Demo checkpoint</h1>
      <p>Welcome, <strong>{demoName}</strong>. This screen demonstrates the next step in a generic authentication journey.</p>
      <div className="demo-notice">No password or one-time code is requested, transmitted, or stored in this simulation.</div>
      <button className="login-button" type="button" onClick={completeDemo} disabled={loading}>
        {loading ? "Completing..." : "Complete demo"}
      </button>
      {message && <p className="verification-message" role="status">{message}</p>}
      <button className="another" type="button" onClick={onBack}>Try another demo name</button>
    </main>
  );
}
