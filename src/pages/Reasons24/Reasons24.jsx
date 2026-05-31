import "./Reasons24.css";
import PageLayout from "../../components/PageLayout/PageLayout";

import ShayariSection from "../../components/ShayariSection/ShayariSection";
import { Link } from "react-router-dom";
import ReasonCard from "../../components/ReasonCard/ReasonCard";

import reasons24 from "../../data/reasons24";

function Reasons24() {

  return (

    <PageLayout>

      <div className="reasons-page">

        <div className="reasons-header">

          <p>
            TWENTY THREE REASONS
          </p>

          <h1>
            Why You Are
            <span> Precious</span>
          </h1>

        </div>

        <div className="reasons-container">

          {reasons24.map((reason, index) => (

            <div
              className="fade-card"
              key={index}
              style={{
                animationDelay:`${index * 0.08}s`
              }}
            >

<ReasonCard
  number={index + 1}
  text={reason.text}
  image={reason.image}
/>

            </div>

          ))}

        </div>
        <div className="next-button-wrapper">

        <Link
    to="/Letters"
    className="next-page-button"
  >
    Continue The Journey →
  </Link>

</div>

        <ShayariSection
          quote="Hazaron khwahishen aisi ke har khwahish pe dam nikle."
          poet="Mirza Ghalib"
        />

      </div>
      
      
    </PageLayout>

  );
}


export default Reasons24;