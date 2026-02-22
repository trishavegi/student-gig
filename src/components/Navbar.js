
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>Student Gig</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/login" className="signin-btn">
          Sign In
        </Link>

        <Link to="/register" className="signup-btn">
          Sign Up
        </Link>
      </div>
    </div>
  );
}

export default Navbar;