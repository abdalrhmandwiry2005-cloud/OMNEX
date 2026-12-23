
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/useLanguage';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-main">
        <Link to="/" className="brand footer-brand" aria-label={t('nav.homeLabel')}>
          <img src="/omnex-logo.png" alt={t('nav.logo')} />
          <span><b>OMNEX</b><small>{t('brand.tagline')}</small></span>
        </Link>
        <p>{t('footer.description')}</p>
        <Link to="/contact" className="footer-contact">{t('footer.contact')} <span aria-hidden="true">←</span></Link>
      </div>
      <div className="footer-bottom">
        <p>{t('footer.copyright')}</p>
        <div><Link to="/services">{t('nav.services')}</Link><Link to="/portfolio">{t('nav.portfolio')}</Link><Link to="/about">{t('nav.about')}</Link></div>
        <p className="footer-tagline">{t('brand.tagline')}</p>
      </div>
    </footer>
  );
}

export default Footer;
