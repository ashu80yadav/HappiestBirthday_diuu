import "./EmotionalSupport.css";
import { Link } from "react-router-dom";

import PageLayout from "../../components/PageLayout/PageLayout";

import RainEffect from "../../components/RainEffect/RainEffect";

import HugButton from "../../components/HugButton/HugButton";

import VoiceNote from "../../components/VoiceNote/VoiceNote";

import HiddenMessage from "../../components/HiddenMessage/HiddenMessage";

import ShayariSection from "../../components/ShayariSection/ShayariSection";

function EmotionalSupport() {

  return (

    <PageLayout>

      <RainEffect />

      <div className="support-page">

        <div className="support-overlay"></div>

        <div className="support-content">

          <p className="support-small">
            FOR YOUR HEAVY DAYS
          </p>

          <h1>
            If The World
            <span> Hurts You</span>
          </h1>

          <div className="comfort-box">

            <p>
              If someday life becomes too heavy…
            </p>

            <p>
              If people misunderstand your heart…
            </p>

            <p>
              If you feel tired of pretending to stay strong…
            </p>

            <p>
              Then return here.
            </p>

            <p className="highlight-line">
              You never have to fight alone.
            </p>

          </div>

          <VoiceNote
            title="A Voice Note For You 🤍"
            src="/voice-notes/proud.mp3"
          />

          <HiddenMessage
            message="Even on your darkest days, you are deeply loved and valued."
          />

          <HugButton />

        </div>
        
        <ShayariSection
          quote="Tere hisse ki taqlwwfein mai apne sar lu ,Tere hisse ki taqlwwfein mai apne sar lu,  Mere hisse ka bhi tu muskuraya kar."
          poet="Jaun Elia"
        />   

      </div>
      <div className="next-button-wrapper">

<Link
  to="/open-when"
  className="next-page-button"
>
  Continue The Journey →
</Link>

</div>
    </PageLayout>

  );
}

export default EmotionalSupport;