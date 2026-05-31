import React, { useState } from "react";
import "./PreviousMemories.css";
import { Link } from "react-router-dom";

import PageLayout from "../../components/PageLayout/PageLayout";
import ShayariSection from "../../components/ShayariSection/ShayariSection";

const memories = [
  "/photos/previous/child1.webp",
  "/photos/previous/child2.webp",
  "/photos/previous/child3.webp"
];

function PreviousMemories() {
  // State to track which images have been revealed
  const [revealedCards, setRevealedCards] = useState([]);

  // Function to handle the click and reveal the image
  const handleReveal = (index) => {
    if (!revealedCards.includes(index)) {
      setRevealedCards([...revealedCards, index]);
    }
  };

  return (
    <PageLayout>
      <div className="memory-page">
        <h1>
          Our
          <span> Memories</span>
        </h1>

        <div className="memory-grid">
          {memories.map((photo, index) => {
            const isRevealed = revealedCards.includes(index);
            return (
              <div
                className={`memory-card ${isRevealed ? "revealed" : ""}`}
                key={index}
                onClick={() => handleReveal(index)}
              >
                <img src={photo} alt="memory" />
                
                {/* Overlay text that shows when the image is hidden */}
                <div className="reveal-overlay">
                  <span>Click to Reveal</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="next-button-wrapper">
          <Link to="/emotional-support" className="next-page-button">
            Continue The Journey →
          </Link>
        </div>

        <ShayariSection
          quote="Tum mera woh khwab ho jo kisi aur ka nahi ho sakta."
          poet="Jaun Elia"
        />
      </div>
    </PageLayout>
  );
}

export default PreviousMemories;