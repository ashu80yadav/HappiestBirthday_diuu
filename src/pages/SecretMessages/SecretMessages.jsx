import { useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "../../components/PageLayout/PageLayout";
import "./SecretMessages.css";

const messages = [

  {
    title: "Secret Message #1",
    text: "Thank you for being my safe place when life became difficult."
  },

  {
    title: "Secret Message #2",
    text: "No matter how old we become, you'll always be my favorite person to annoy."
  },

  {
    title: "Secret Message #3",
    text: "If life ever gets too loud, remember you can always come home."
  },

  {
    title: "Secret Message #4",
    text: "I may not say it every day, but I am endlessly grateful for you."
  }

];

function SecretMessages() {

  const [opened, setOpened] = useState(null);

  return (

    <PageLayout>

      <div className="secret-page">

        <p className="secret-subtitle">
          ONE LAST SECRET
        </p>

        <h1>
          Hidden
          <span> Messages</span>
        </h1>

        <div className="secret-container">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`secret-card ${
                opened === index ? "opened" : ""
              }`}
              onClick={() => setOpened(index)}
            >

              {opened === index ? (

                <>
                  <div className="secret-heart">
                    🤍
                  </div>

                  <h2>
                    {msg.title}
                  </h2>

                  <p>
                    {msg.text}
                  </p>
                </>

              ) : (

                <>
                  <div className="secret-lock">
                    🔒
                  </div>

                  <h3>
                    {msg.title}
                  </h3>

                  <span>
                    Tap to reveal
                  </span>
                </>

              )}

            </div>

          ))}

        </div>

        <div className="special-shayari">

          <h2>
            A Little Shayari For You 🤍
          </h2>

          <p>
            I love you itna,🥰
            <br />
            You love me jitna.☺️
            <br /><br />

            I love you tab tab,😌
            <br />
            You love me jab jab.🥰
            <br /><br />

            Na jane you love me kab tak,🙂‍↔️
            <br />
            But I love you marte dam tak.🙂‍↕️
          </p>

        </div>

      </div>

      <div className="next-button-wrapper">

        <Link
          to="/finale"
          className="next-page-button"
        >
          Final Surprise →
        </Link>

      </div>

    </PageLayout>

  );
}

export default SecretMessages;