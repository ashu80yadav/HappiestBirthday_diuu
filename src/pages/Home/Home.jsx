import "./Home.css";

import { Link } from "react-router-dom";

import PageLayout from "../../components/PageLayout/PageLayout";

import ShayariSection from "../../components/ShayariSection/ShayariSection";

import TypewriterText from "../../components/TypewriterText/TypewriterText";

function Home() {

  return (
    

    <PageLayout>

      <div className="home-page">

        <div className="gradient-orb orb1"></div>
        <div className="gradient-orb orb2"></div>

        <section className="hero-section">

          <p className="small-title">
            FOR MY DEAREST SISTER
          </p>

          <h1 className="main-title">
            Happy
            <span> 23rd </span>
            Birthday
          </h1>

          <TypewriterText
            text="23 years of your existence made this world softer, kinder and more beautiful."
          />

          <Link
            to="/24-reasons"
            className="enter-button"
          >
            Begin The Journey ✨
          </Link>

          <div className="scroll-indicator">
            scroll
          </div>

        </section>

        <section className="home-message">

          <h2>
            Some people make life easier just by existing.
          </h2>

          <p>
            This little world was created only
            for you — for your smile, your tears,
            your strength, your kindness and every
            silent battle you survived.
          </p>

        </section>

        <ShayariSection
          quote="Dil hi to hai na sang-o-khisht, dard se bhar na aaye kyun."
          poet="Mirza Ghalib"
        />

      </div>

    </PageLayout>

  );
}

export default Home;