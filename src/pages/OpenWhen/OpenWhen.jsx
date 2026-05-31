import { useState } from "react";
import "./OpenWhen.css";
import { Link } from "react-router-dom";
import PageLayout from "../../components/PageLayout/PageLayout";

const letters = [

  {
    title:"Open When You Feel Alone",
    text:"You are never truly alone. Somewhere, someone is always praying for your happiness."
  },

  {
    title:"Open When You Want To Cry",
    text:"You don't always have to stay strong. Rest. Feel. Heal slowly."
  },

  {
    title:"Open When Life Feels Unfair",
    text:"Some storms exist only to show us how strong we really are."
  },

  {
    title:"Open When You Doubt Yourself",
    text:"You have survived every difficult chapter so far. Don't underestimate yourself now."
  }

];

function OpenWhen() {

  const [openedIndex, setOpenedIndex] = useState(null);

  return (

    <PageLayout>

      <div className="open-page">

        <h1>
          Open
          <span> When...</span>
        </h1>

        <div className="letters-container">

          {letters.map((item, index) => (

            <div
              className={`letter-card ${
                openedIndex === index ? "opened" : ""
              }`}
              key={index}
              onClick={() => setOpenedIndex(index)}
            >

              {openedIndex === index ? (

                <>
                  <div className="heart-burst">
                    ❤️
                  </div>

                  <h2>{item.title}</h2>

                  <p>{item.text}</p>
                </>

              ) : (

                <div className="closed-letter">

  <div className="letter-heart">
    💌
  </div>

  <h3 className="letter-title-preview">
    {item.title}
  </h3>

</div>

              )}

            </div>

          ))}

        </div>

      </div>

      <div className="next-button-wrapper">

        <Link
          to="/happiness-kit"
          className="next-page-button"
        >
          Continue The Journey →
        </Link>

      </div>

    </PageLayout>

  );
}

export default OpenWhen;