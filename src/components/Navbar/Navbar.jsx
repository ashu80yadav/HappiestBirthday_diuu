import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <Link to="/secret-messages">
        For My Diuu ✨
        </Link>
      </div>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/bond-timeline">
          BondTimeline
        </Link>

        <Link to="/24-reasons">
          24 Reasons
        </Link>

        <Link to="/previous-memories">
          Memories
        </Link>

        <Link to="/letters">
          Letters
        </Link>

        <Link to="/finale">
          Finale
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;