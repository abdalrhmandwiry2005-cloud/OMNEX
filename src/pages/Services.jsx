import { Link } from 'react-router-dom';
import { useLanguage } from '../context/useLanguage';

function Services() {
  const { t } = useLanguage();
  const services = t('services.items');

  return (
    <main className="inner-page">
      <header className="page-hero">
        <p className="section-label">{t('services.heroEyebrow')}</p>
        <h1>{t('services.heroTitle')}<br /><span>{t('services.heroTitleHighlight')}</span></h1>
        <p>{t('services.heroDescription')}</p>
      </header>
      <section className="page-section">
        <div className="service-detail-grid">
          {services.map((service, index) => (
            <article className="service-detail-card" key={service.title}>
              <div className="detail-card-top"><span className="item-number">0{index + 1}</span><span className="english-label">{service.english}</span></div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <ul>{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <div className="price-note">{service.price}</div>
            </article>
          ))}
        </div>
        <p className="pricing-disclaimer">{t('services.pricingDisclaimer')}</p>
      </section>
      <section className="page-cta"><div><p className="section-label">{t('services.ctaEyebrow')}</p><h2>{t('services.ctaTitle')}</h2><p>{t('services.ctaDescription')}</p></div><Link to="/contact" className="primary-button">{t('services.ctaAction')} <span aria-hidden="true">←</span></Link></section>
    </main>
  );
}

export default Services;
