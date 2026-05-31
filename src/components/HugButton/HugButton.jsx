import { useState } from "react";
import "./HugButton.css";

function HugButton() {

  const [showHug, setShowHug] = useState(false);

  const handleHug = () => {
    setShowHug(true);
  };

  return (
    <div className="hug-container">

      <button
        className="hug-button"
        onClick={handleHug}
      >
        Hug Me 🤍
      </button>

      {showHug && (

        <div className="hug-overlay">

          <div className="hug-scene">

            <div className="arm arm-left"></div>

            <div className="heart-center">
              🤍
            </div>

            <div className="arm arm-right"></div>

          </div>

          <div className="hug-message">

            <h2>
              A Hug For You
            </h2>

            <p>
              If life ever feels heavy...
              <br />
              remember this hug exists.
              <br />
              And so do I. 🤍
            </p>

          </div>

          <button
            className="continue-btn"
            onClick={() => setShowHug(false)}
          >
            Continue Journey →
          </button>

        </div>

      )}

    </div>
  );
}

export default HugButton;