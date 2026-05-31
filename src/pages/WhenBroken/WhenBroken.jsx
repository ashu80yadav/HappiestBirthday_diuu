import { useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "../../components/PageLayout/PageLayout";
import "./WhenBroken.css";

function WhenBroken() {

  const [holdingHand, setHoldingHand] = useState(false);

  return (

    <PageLayout>

      <div className="broken-page">

        <p className="broken-subtitle">
          FOR THE DAYS YOU FEEL LOST
        </p>

        <h1>
          When You Feel
          <span> Broken</span>
        </h1>

        <div className="letter-box">

          <p>

            If life ever becomes too heavy...
            <br /><br />

            If people disappoint you.
            <br />

            If your heart feels tired.
            <br />

            If nobody seems to understand.

            <br /><br />

            Please remember this:

            <br /><br />

            You do not need to carry everything alone.

            <br /><br />

            There will always be at least one person
            in this world who wants to know
            how you're doing.

            <br /><br />

            Me.

          </p>

        </div>

        <button
          className="hold-hand-btn"
          onClick={() => setHoldingHand(true)}
        >
          Hold My Hand 🤍
        </button>

        {holdingHand && (

          <div className="comfort-popup">

            <div className="comfort-card">

              <div className="holding-hand">
                🤝
              </div>

              <h2>
                You Are Not Alone
              </h2>

              <p>

                You don't have to be strong today.

                <br /><br />

                Rest.

                <br />

                Cry.

                <br />

                Breathe.

                <br />

                Heal.

                <br /><br />

                I am still here.

              </p>

              <button
                onClick={() => setHoldingHand(false)}
              >
                Thank You 🤍
              </button>

            </div>

          </div>

        )}

        <div className="comfort-grid">

          <div className="comfort-item">
            🌙 One bad day is not a bad life.
          </div>

          <div className="comfort-item">
            ☀️ Better days always return.
          </div>

          <div className="comfort-item">
            🌸 Healing is not a race.
          </div>

          <div className="comfort-item">
            🤍 You matter more than you know.
          </div>

        </div>

      </div>

      <div className="next-button-wrapper">

        <Link
          to="/finale"
          className="next-page-button"
        >
          Continue The Journey →
        </Link>

      </div>

    </PageLayout>

  );
}

export default WhenBroken;