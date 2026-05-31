import { useState } from "react";

import "./HiddenMessage.css";

function HiddenMessage({ message }) {

  const [opened, setOpened] = useState(false);

  return (

    <div className="hidden-message-wrapper">

      {!opened ? (

        <button
          className="secret-star"
          onClick={() => setOpened(true)}
        >
          ✦
        </button>

      ) : (

        <div className="secret-message-card">

          <p>{message}</p>

        </div>

      )}

    </div>

  );
}

export default HiddenMessage;