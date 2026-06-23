import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar">

      <h2>Meal App</h2>

      <div>

        <Link to="/">Home</Link>

        <Link to="/meals">Meals</Link>

        <Link to="/about">About</Link>

      </div>

    </nav>
  );
}

export default Header;