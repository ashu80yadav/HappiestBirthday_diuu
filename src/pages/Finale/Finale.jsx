import "./Finale.css";

import Confetti from "react-confetti";

import PageLayout from "../../components/PageLayout/PageLayout";

function Finale() {

  return (

    <PageLayout>

      <Confetti />

      <div className="finale-page">

        <p>
          AND FINALLY...
        </p>

        <h1>
          Happy 23rd
          <span> Birthday</span>
        </h1>

        <div className="final-message">

          <p>
            Thank you for existing.
          </p>

          <p>
            Thank you for surviving every difficult chapter.
          </p>

          <p>
            Thank you for being the kind soul this world desperately needs.
          </p>

          <p className="last-line">
            No matter where life takes us…
            you will always have me.
          </p>

        </div>

      </div>

    </PageLayout>

  );
}

export default Finale;