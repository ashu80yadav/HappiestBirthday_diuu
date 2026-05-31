import "./ShayariSection.css";

function ShayariSection({ quote, poet }) {
  return (
    <div className="shayari-section">

      <div className="shayari-line"></div>

      <p className="shayari-text">
        “{quote}”
      </p>

      <h3 className="shayari-poet">
        — {poet}
      </h3>

      <div className="shayari-line"></div>

    </div>
  );
}

export default ShayariSection;