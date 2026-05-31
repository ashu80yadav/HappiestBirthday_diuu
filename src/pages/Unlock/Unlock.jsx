import { useState } from "react";
import "./Unlock.css";

function Unlock({ onUnlock }) {

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const secretPassword = "150g";

  const handleUnlock = () => {

    if (password.trim().toLowerCase() === secretPassword.toLowerCase()) {

      localStorage.setItem(
        "birthdayUnlocked",
        "true"
      );

      onUnlock();

    } else {

      setError(
        "🤍 That's not our secret. Try again."
      );

    }

  };

  return (

    <div className="unlock-screen">

      <div className="stars"></div>

      <div className="unlock-card">

        <p className="small-title">
          FOR MY DEAREST SISTER
        </p>

        <h1>
          Happy 23rd Birthday ✨
        </h1>

        <p className="unlock-description">

          I built a small universe of memories,
          laughter, gratitude and love.

          <br /><br />

          Before you enter,
          tell me our little secret.

        </p>

        <input
          type="password"
          placeholder="Enter our secret..."
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleUnlock();
            }
          }}
        />

        <button onClick={handleUnlock}>
          Begin The Journey 🤍
        </button>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

      </div>

    </div>

  );
}

export default Unlock;