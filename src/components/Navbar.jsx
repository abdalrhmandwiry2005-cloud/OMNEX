
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="التنقل الرئيسي">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="OMNEX — الرئيسية">
          <img src="/omnex-logo.png" alt="شعار OMNEX" />
          <span><b>OMNEX</b><small>DESIGN. DEVELOP. GROW.</small></span>
        </Link>

        <div id="primary-navigation" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
          <Link to="/" className="mobile-menu-brand" onClick={closeMenu} aria-label="OMNEX — الرئيسية">
            <img src="/omnex-logo.png" alt="شعار OMNEX" />
            <span><b>OMNEX</b><small>DESIGN. DEVELOP. GROW.</small></span>
          </Link>
          <NavLink to="/" end onClick={closeMenu}>الرئيسية</NavLink>
          <NavLink to="/services" onClick={closeMenu}>خدماتنا</NavLink>
          <NavLink to="/portfolio" onClick={closeMenu}>أعمالنا</NavLink>
          <NavLink to="/about" onClick={closeMenu}>من نحن</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>تواصل معنا</NavLink>
        </div>

        <Link to="/contact" className="nav-button">ابدأ مشروعك <span>←</span></Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span className="menu-icon" />
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
