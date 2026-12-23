
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <Link to="/" className="brand footer-brand" aria-label="OMNEX — الرئيسية">
          <img src="/omnex-logo.png" alt="شعار OMNEX" />
          <span><b>OMNEX</b><small>DESIGN. DEVELOP. GROW.</small></span>
        </Link>
        <p>نبني حضوراً رقمياً يساعد مشروعك على النمو.</p>
        <Link to="/contact" className="footer-contact">تواصل معنا <span>←</span></Link>
      </div>
      <div className="footer-bottom">
        <p>© 2026 OMNEX. جميع الحقوق محفوظة.</p>
        <div><Link to="/services">خدماتنا</Link><Link to="/portfolio">أعمالنا</Link><Link to="/about">من نحن</Link></div>
        <p className="footer-tagline">DESIGN. DEVELOP. GROW.</p>
      </div>
    </footer>
  );
}

export default Footer;
