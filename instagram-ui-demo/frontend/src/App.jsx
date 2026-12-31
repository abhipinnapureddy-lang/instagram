import { useState } from "react";
import "./App.css";
import Verification from "./Verification";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");

function AuthLabMark() {
  return <div className="authlab-mark" aria-hidden="true">A</div>;
}

export default function App() {
  const [demoName, setDemoName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!API_BASE_URL) {
      setMessage("Backend URL is not configured. Set VITE_API_BASE_URL in the frontend environment.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/demo-start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demoName: demoName.trim() })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Could not start the simulation.");
      setStep(2);
    } catch (error) {
      console.error("[AuthLab] API request failed:", error);
      setMessage(error instanceof Error ? error.message : "Unable to connect to the demo server.");
    } finally {
      setLoading(false);
    }
  }

  if (step === 2) {
    return <Verification demoName={demoName} onBack={() => setStep(1)} />;
  }

  return (
    <main className="page">
      <div className="language">AUTHLAB · LEARNING SANDBOX</div>
      <div className="logo-area">
        <AuthLabMark />
        <p className="demo-label">INDEPENDENT AUTHENTICATION DEMO</p>
      </div>

      <section className="login-area">
        <h1 className="auth-title">Explore a sign-in flow</h1>
        <p className="auth-copy">Use a made-up display name to walk through this UI demonstration.</p>
        <div className="demo-notice">Demo only. Never enter a real password, account name, or verification code.</div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Synthetic demo name"
            value={demoName}
            onChange={e => setDemoName(e.target.value)}
            maxLength={40}
            required
            autoComplete="off"
          />
          <button className="login-button" type="submit" disabled={loading}>
            {loading ? "Starting..." : "Start demo"}
          </button>
        </form>
        {message && <p className="message" role="alert">{message}</p>}
      </section>

      <section className="bottom-area">
        <p className="footer-note">AuthLab is an independent educational project and is not affiliated with any social platform.</p>
      </section>
    </main>
  );
}
