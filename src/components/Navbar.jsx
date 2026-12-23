
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <img src="/omnex-logo.png.png" alt="OMNEX" />
        <span>OMNEX</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/work">Our Work</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <Link to="/contact" className="nav-button">
        Let's Talk ↗
      </Link>
    </nav>
  );
}

export default Navbar;
