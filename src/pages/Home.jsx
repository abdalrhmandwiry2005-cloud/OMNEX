import { Link } from 'react-router-dom';
import { useLanguage } from '../context/useLanguage';

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="section-label">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Home() {
  const { t } = useLanguage();
  const problemItems = t('home.problem.items');
  const services = t('home.services.items');
  const sectors = t('home.sectors.items');
  const whyItems = t('home.why.items');
  const clinicDetails = t('home.problem.clinicDetails');

  return (
    <main>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-label"><span /> {t('brand.tagline')}</p>
            <h1>{t('home.hero.title')} <span>{t('home.hero.highlight')}</span></h1>
            <p className="hero-description">{t('home.hero.description')}</p>
            <div className="hero-actions">
              <Link to="/contact" className="primary-button">{t('home.hero.primary')} <span aria-hidden="true">←</span></Link>
              <Link to="/portfolio" className="secondary-button">{t('home.hero.secondary')}</Link>
            </div>
            <div className="hero-proof"><span className="proof-dot" /> {t('home.hero.proof')} <span>·</span> {t('home.hero.proofDetail')}</div>
          </div>

          <div className="hero-art" aria-label={t('home.hero.mockAlt')} role="img">
            <div className="art-glow" />
            <div className="browser-card">
              <div className="browser-top"><span /><span /><span /><b>omnex</b></div>
              <div className="browser-content">
                <span className="mock-tag">{t('home.hero.mockTag')}</span>
                <div className="mock-title">{t('home.hero.mockTitleFirst')}<br />{t('home.hero.mockTitleSecond')}</div>
                <div className="mock-lines"><i /><i /><i /></div>
                <div className="mock-action">{t('home.hero.mockAction')} <span aria-hidden="true">←</span></div>
                <div className="mock-stats"><span><b>{t('home.hero.statClarityValue')}</b>{t('home.hero.statClarity')}</span><span><b>{t('home.hero.statPresenceValue')}</b>{t('home.hero.statPresence')}</span></div>
              </div>
            </div>
            <div className="floating-chip"><span>✦</span> {t('home.hero.chip')}</div>
            <div className="hero-orbit">OMNEX<br /><b>01 — 03</b></div>
          </div>
        </div>
        <div className="hero-bottom"><span>{t('home.hero.bottom')}</span><a href="#why-website">{t('home.hero.bottomLink')}</a></div>
      </section>

      <section className="content-section problem-section" id="why-website">
        <SectionHeading
          eyebrow={t('home.problem.eyebrow')}
          title={t('home.problem.title')}
          description={t('home.problem.description')}
        />
        <div className="problem-layout">
          <div className="problem-list">
            {problemItems.map(([title, text], index) => (
              <article className="problem-item" key={title}>
                <span className="item-number">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><span className="item-arrow">↙</span>
              </article>
            ))}
          </div>
          <article className="story-card">
            <div className="story-top"><span className="status-dot" /> {t('home.problem.storyLabel')}</div>
            <p className="story-kicker">{t('home.problem.storyKicker')}</p>
            <h3>{t('home.problem.storyTitle')}</h3>
            <p>{t('home.problem.storyDescription')}</p>
            <div className="clinic-preview">
              <div className="clinic-brand"><span>+</span><b>{t('home.problem.clinicName')}</b><small>{t('home.problem.clinicSpecialty')}</small></div>
              <div className="clinic-details">{clinicDetails.map((detail) => <span key={detail}>{detail}</span>)}</div>
              <div className="clinic-whatsapp">{t('home.problem.clinicAction')} <span aria-hidden="true">↖</span></div>
            </div>
            <span className="story-caption">{t('home.problem.storyCaption')}</span>
          </article>
        </div>
      </section>

      <section className="content-section sectors-section">
        <SectionHeading eyebrow={t('home.sectors.eyebrow')} title={t('home.sectors.title')} description={t('home.sectors.description')} />
        <div className="sector-grid">
          {sectors.map((sector, index) => <div className="sector-card" key={sector}><span>0{index + 1}</span><h3>{sector}</h3><b aria-hidden="true">↙</b></div>)}
        </div>
      </section>

      <section className="content-section services-section">
        <div className="section-heading-row">
          <SectionHeading eyebrow={t('home.services.eyebrow')} title={t('home.services.title')} description={t('home.services.description')} />
          <Link className="text-link" to="/services">{t('home.services.all')} <span aria-hidden="true">←</span></Link>
        </div>
        <div className="service-grid">
          {services.map(([title, text], index) => <article className="service-card" key={title}><span className="item-number">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><span className="item-arrow">↙</span></article>)}
        </div>
      </section>

      <section className="content-section why-section">
        <div className="why-intro"><p className="section-label">{t('home.why.eyebrow')}</p><h2>{t('home.why.title')}<br /><span>{t('home.why.highlight')}</span></h2><p>{t('home.why.description')}</p><Link className="text-link" to="/about">{t('home.why.about')} <span aria-hidden="true">←</span></Link></div>
        <div className="why-points">
          {whyItems.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
      </section>
      <section className="closing-cta"><p className="section-label">{t('home.closing.eyebrow')}</p><h2>{t('home.closing.titleFirst')}<br />{t('home.closing.titleSecond')}</h2><Link to="/contact" className="primary-button">{t('home.closing.action')} <span aria-hidden="true">←</span></Link></section>
    </main>
  );
}

export default Home;
