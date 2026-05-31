import "./BondTimeline.css";

import PageLayout from "../../components/PageLayout/PageLayout";

import ShayariSection from "../../components/ShayariSection/ShayariSection";

import timelineData from "../../data/timelineData";

function BondTimeline() {

  return (

    <PageLayout>

      <div className="timeline-page">

        <div className="timeline-header">

          <p>
            OUR STORY
          </p>

          <h1>
            Bond
            <span> Timeline</span>
          </h1>

        </div>

        <div className="timeline-wrapper">

          {timelineData.map((item, index) => (

            <div
              className="timeline-item"
              key={index}
            >

              <div className="timeline-dot"></div>

              <div className="timeline-card">

                <span className="timeline-year">
                  {item.year}
                </span>

                <h2>
                  {item.title}
                </h2>

                <p>
                  {item.text}
                </p>

              </div>

            </div>

          ))}

        </div>

        <ShayariSection
          quote="Ragon mein daudte phirne ke hum nahi qaayal."
          poet="Mirza Ghalib"
        />

      </div>

    </PageLayout>

  );
}

export default BondTimeline;