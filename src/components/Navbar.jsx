import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <nav className="navbar">
      <div className="navbar-brand">Post Feed</div>
      <div className="navbar-links">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/posts" className={linkClass}>
          Posts
        </NavLink>
        <NavLink to="/create" className={linkClass}>
          Create Post
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
