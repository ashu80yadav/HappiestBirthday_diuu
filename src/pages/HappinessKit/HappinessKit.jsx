import { useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "../../components/PageLayout/PageLayout";
import "./HappinessKit.css";

const happinessItems = [

  {
    emoji: "🤍",
    title: "Instant Hug",
    message: "Imagine me standing beside you and saying: everything will be okay Hugging to tighter and tighter."
  },

  {
    emoji: "🌈",
    title: "Smile Challenge",
    message: "Look at yourself in the camera and smile for 5 seconds. Yes, right now. I need reAssuarance too"
  },

  {
    emoji: "✨",
    title: "A Secret Truth",
    message: "You are far more loved than you realize Diuu😘."
  },

  {
    emoji: "🌸",
    title: "Gentle Reminder",
    message: "Bad days do not define your story, it defines you are going to have good days very soon."
  },

  {
    emoji: "💌",
    title: "Little Letter",
    message: "I will always be proud of you, Diuu❤️❤️."
  },

  {
    emoji: "☀️",
    title: "Sunshine Note",
    message: "Your presence makes people's lives brighter,don't have guilt for anything. You are The Lucky Champ"
  }

];

function HappinessKit() {

  const [selected, setSelected] = useState(null);

  return (

    <PageLayout>

      <div className="kit-page">

        <p className="kit-subtitle">
          FOR EMERGENCIES ONLY
        </p>

        <h1>
          Emergency
          <span> Happiness Kit</span>
        </h1>

        <p className="kit-description">

          Whenever life feels heavy,
          choose one of these little happiness capsules.

        </p>

        <div className="kit-grid">

          {happinessItems.map((item, index) => (

            <div
              key={index}
              className="kit-card"
              onClick={() => setSelected(item)}
            >

              <div className="kit-emoji">
                {item.emoji}
              </div>

              <h3>
                {item.title}
              </h3>

            </div>

          ))}

        </div>

        {selected && (

          <div className="kit-popup">

            <div className="kit-popup-card">

              <div className="popup-emoji">
                {selected.emoji}
              </div>

              <h2>
                {selected.title}
              </h2>

              <p>
                {selected.message}
              </p>

              <button
                onClick={() => setSelected(null)}
              >
                Close
              </button>

            </div>

          </div>

        )}

      </div>

      <div className="next-button-wrapper">

        <Link
          to="/when-broken"
          className="next-page-button"
        >
          Continue The Journey →
        </Link>

      </div>

    </PageLayout>

  );
}

export default HappinessKit;