import { useState } from "react";
import "./ReasonCard.css";
import TypewriterReason from "./TypewriterReason";

function ReasonCard({ number, text, image }) {

  const [revealed, setRevealed] = useState(false);

  return (
    <div
      className={`reason-card ${revealed ? "revealed" : ""}`}
      onClick={() => !revealed && setRevealed(true)}
    >

      {!revealed ? (

        <div className="heart-wrapper">

          <div className="heart-pop">
            💌
          </div>

          <h3 className="tap-text">
            Open Letter #{number}
          </h3>

        </div>

      ) : (

        <div className="letter-content">

          <div className="reason-number">
            #{String(number).padStart(2, "0")}
          </div>

          <div className="reason-layout">

            <div className="reason-left">
              <TypewriterReason text={text} />
            </div>

            <div className="reason-right">

              <img
                src={image}
                alt={`Reason ${number}`}
                className="reason-image"
              />

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default ReasonCard;