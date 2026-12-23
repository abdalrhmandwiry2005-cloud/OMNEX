import { Link } from 'react-router-dom';
import { useLanguage } from '../context/useLanguage';

function About() {
  const { t } = useLanguage();
  const paragraphs = t('about.paragraphs');
  const values = t('about.values');

  return (
    <main className="inner-page">
      <header className="page-hero">
        <p className="section-label">{t('about.heroEyebrow')}</p>
        <h1>{t('about.heroTitle')}<br /><span>{t('about.heroTitleHighlight')}</span></h1>
        <p>{t('about.heroDescription')}</p>
      </header>
      <section className="about-story page-section">
        <div className="about-statement"><span className="statement-mark">O.</span><p>{t('about.statement')}</p></div>
        <div className="about-copy"><p className="section-label">{t('about.copyEyebrow')}</p><h2>{t('about.copyTitleFirst')}<br />{t('about.copyTitleSecond')}</h2><p>{paragraphs[0]}</p><p>{paragraphs[1]}</p></div>
      </section>
      <section className="values-section">
        <p className="section-label">{t('about.valuesEyebrow')}</p><h2>{t('about.valuesTitle')}</h2>
        <div className="values-grid">
          {values.map(([title, description], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>
      <section className="page-cta"><div><p className="section-label">{t('about.ctaEyebrow')}</p><h2>{t('about.ctaTitle')}</h2><p>{t('about.ctaDescription')}</p></div><Link to="/contact" className="primary-button">{t('about.ctaAction')} <span aria-hidden="true">←</span></Link></section>
    </main>
  );
}

export default About;
