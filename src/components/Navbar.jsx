
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../context/useLanguage';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label={t('nav.label')}>
        <Link to="/" className="brand" onClick={closeMenu} aria-label={t('nav.homeLabel')}>
          <img src="/omnex-logo.png" alt={t('nav.logo')} />
          <span><b>OMNEX</b><small>{t('brand.tagline')}</small></span>
        </Link>

        <div id="primary-navigation" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
          <Link to="/" className="mobile-menu-brand" onClick={closeMenu} aria-label={t('nav.homeLabel')}>
            <img src="/omnex-logo.png" alt={t('nav.logo')} />
            <span><b>OMNEX</b><small>{t('brand.tagline')}</small></span>
          </Link>
          <NavLink to="/" end onClick={closeMenu}>{t('nav.home')}</NavLink>
          <NavLink to="/services" onClick={closeMenu}>{t('nav.services')}</NavLink>
          <NavLink to="/portfolio" onClick={closeMenu}>{t('nav.portfolio')}</NavLink>
          <NavLink to="/about" onClick={closeMenu}>{t('nav.about')}</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>{t('nav.contact')}</NavLink>
        </div>

        <Link to="/contact" className="nav-button">{t('nav.start')} <span aria-hidden="true">←</span></Link>
        <button
          className="language-toggle"
          type="button"
          aria-label={t('nav.switchLanguage')}
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
        >
          {language === 'ar' ? 'EN' : 'عربي'}
        </button>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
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
