
import { useState, useEffect } from "react";
import "./Verification.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");

export default function Verification({ username, onBack }) {
  const [testLabel, setTestLabel] = useState("");
  const [trust, setTrust] = useState(true);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setTimeout(
      () => setSeconds(s => s - 1),
      1000
    );

    return () => clearTimeout(timer);
  }, [seconds]);

  async function verify(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!API_BASE_URL) {
      setMessage("The backend URL is not configured.");
      setLoading(false);
      return;
    }

    console.log("[demo-verify] submitting synthetic test data");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/demo-verify`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            source: "verification_screen",
            testLabel
          })
        }
      );

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setMessage(data.message || "Demo verification failed.");
        return;
      }

      setMessage(data.message);

    } catch (error) {
      console.error("[demo-verify] request failed", error);
      setMessage("Unable to reach the demo backend. Confirm it is running on port 5000.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="verification">

      <button onClick={onBack} className="back">
        ←
      </button>

      <h1>Verify your account</h1>

      <p>
        Enter the OTP sent to the registered number for account{' '} <strong>{username}</strong>.
      </p>

      <div className="verification-art">
        🔐
      </div>

      <form onSubmit={verify}>
        <input
          placeholder="Enter OTP"
          value={testLabel}
          onChange={e => setTestLabel(e.target.value)}
          required
          autoComplete="off"
          aria-label="Synthetic test label"
        />

        <p className="timer">
           timer: 00:
          {String(seconds).padStart(2, "0")}
        </p>

        <label className="trust">
          <input
            type="checkbox"
            checked={trust}
            onChange={e => setTrust(e.target.checked)}
          />
          Trust this device
        </label>

        <button
          className="login-button"
          type="submit"
          disabled={loading || testLabel.trim().length === 0}
        >
          {loading ? "Verifying..." : "Continue"}
        </button>
      </form>

      {message && (
        <p className="verification-message" aria-live="polite">
          {message}
        </p>
      )}

      <button className="another" type="button" onClick={onBack}>
        Use a different account
      </button>

    </div>
  );
}
