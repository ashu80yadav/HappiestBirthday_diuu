import "./Letters.css";
import PageLayout from "../../components/PageLayout/PageLayout";
import { Link } from "react-router-dom";

import ShayariSection from "../../components/ShayariSection/ShayariSection";

import lettersData from "../../data/lettersData";

function Letters() {

  return (

    <PageLayout>

      <div className="letters-page">

        <div className="letters-header">

          <p>
            UNSAID EMOTIONS
          </p>

          <h1>
            Letters
            <span> I Never Said</span>
          </h1>

        </div>

        <div className="letters-container">

          {lettersData.map((letter, index) => (

            <div
              className="letter-paper"
              key={index}
            >

              <h2>
                {letter.title}
              </h2>

              <p>
                {letter.text}
              </p>

            </div>

          ))}

          
        </div>
        <div className="next-button-wrapper">
      <Link
    to="/previous-memories"
    className="next-page-button"
  >
    Continue The Journey →
  </Link>
</div>

        <ShayariSection
          quote="Mohabbat mein nahi hai farq jeene aur marne ka."
          poet="Mirza Ghalib"
        />

      </div>
      
    

    </PageLayout>

  );
}

export default Letters;