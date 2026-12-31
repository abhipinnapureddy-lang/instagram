
import { useState } from "react";
import "./App.css";
import Verification from "./Verification";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");

function InstagramLogo() {
  return (
    <svg viewBox="0 0 100 100" className="insta-logo">
      <defs>
        <linearGradient
          id="instagramGradient"
          x1="0%" y1="100%"
          x2="100%" y2="0%"
        >
          <stop offset="0%" stopColor="#FFD600" />
          <stop offset="35%" stopColor="#FF0069" />
          <stop offset="70%" stopColor="#D300C5" />
          <stop offset="100%" stopColor="#7638FA" />
        </linearGradient>
      </defs>

      <rect
        x="8" y="8" width="84" height="84"
        rx="25"
        fill="none"
        stroke="url(#instagramGradient)"
        strokeWidth="9"
      />

      <circle
        cx="50" cy="50" r="19"
        fill="none"
        stroke="url(#instagramGradient)"
        strokeWidth="9"
      />

      <circle cx="76" cy="25" r="5" fill="#D300C5" />
    </svg>
  );
}

function App() {
  const [username, setUsername] = useState("");
  const [syntheticTestPassword, setSyntheticTestPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);


async function handleSubmit(e) {
  e.preventDefault();

  setLoading(true);
  setMessage("");

  if (!API_BASE_URL) {
    setMessage("The backend URL is not configured.");
    setLoading(false);
    return;
  }

  console.log("[demo-login] submitting synthetic login form");

  try {
    const response = await fetch(
    `${API_BASE_URL}/api/demo-login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          syntheticTestPassword,
          source: "login_screen"
        })
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Unable to submit demo login.");
    }

    setSyntheticTestPassword("");
    setMessage(data.message);
    setStep(2);

  } catch (error) {
    console.error("[demo-login] request failed", error);
    setMessage(error instanceof Error ? error.message : "Unable to connect to server.");
  } finally {
    setLoading(false);
  }
}


  // SECOND SCREEN
  if (step === 2) {
    return (
      <Verification
        username={username}
        onBack={() => setStep(1)}
      />
    );
  }

  // FIRST SCREEN
  return (
    <main className="page">

      <div className="language">
        English (UK)
      </div>

      <div className="logo-area">
        <InstagramLogo />
      </div>

      <section className="login-area">

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="password"
            value={syntheticTestPassword}
            onChange={(e) => setSyntheticTestPassword(e.target.value)}
            required
            autoComplete="off"
            name="syntheticTestPassword"
          />

          <button
            className="login-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Connecting..." : "Continue"}
          </button>

        </form>

        <p className="forgot">Forgot password?</p>

        {message && (
          <p className="message">{message}</p>
        )}

      </section>

      <section className="bottom-area">
        <button
          className="create-button"
          type="button"
          onClick={() => setMessage("Please use the account already created.")}
        >
          Create account
        </button>

        <div className="meta">
          <span className="meta-symbol">∞</span>
          Meta
        </div>
      </section>

    </main>
  );
}

export default App;
