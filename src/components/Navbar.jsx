import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Gym Membership</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/plans">Plans</Link>
        <Link to="/join">Join Gym</Link>
        <Link to="/history">Membership History</Link>
      </div>
    </nav>
  );
}

export default Navbar;