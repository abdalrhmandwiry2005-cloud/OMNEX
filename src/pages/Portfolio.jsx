import { Link } from 'react-router-dom';
import { useLanguage } from '../context/useLanguage';

function Portfolio() {
  const { t } = useLanguage();
  const concepts = t('portfolio.items');

  return (
    <main className="inner-page">
      <header className="page-hero">
        <p className="section-label">{t('portfolio.heroEyebrow')}</p>
        <h1>{t('portfolio.heroTitle')}<br /><span>{t('portfolio.heroTitleHighlight')}</span></h1>
        <p>{t('portfolio.heroDescription')}</p>
      </header>
      <section className="page-section">
        <div className="portfolio-grid">
          {concepts.map((concept, index) => {
            const variant = ['dental', 'restaurant', 'business'][index];
            return (
              <article className="portfolio-card" key={concept.title}>
                <div className={`concept-preview ${variant}`}>
                  <div className="concept-browser"><span /><span /><span /><small>{t('portfolio.previewLabel')}</small></div>
                  <div className="concept-site">
                    <div className="concept-site-nav"><b>{concept.brand}</b><span>{t('portfolio.conceptNav')}</span></div>
                    <div className="concept-site-copy"><i>{t('portfolio.conceptKind')}</i><strong>{concept.previewTitle}</strong><p>{concept.previewText}</p><b>{concept.previewAction} <span aria-hidden="true">←</span></b></div>
                    <div className="concept-site-blocks"><span /><span /><span /></div>
                  </div>
                  <span className="concept-mark">{t('portfolio.conceptMark')}</span>
                </div>
                <div className="portfolio-card-body">
                  <div className="portfolio-card-meta"><span>{t('portfolio.conceptKind')}</span><b>0{index + 1}</b></div>
                  <h2>{concept.title}</h2><p className="english-label">{concept.english}</p>
                  <p className="portfolio-summary">{concept.summary}</p>
                  <div className="tag-list">{concept.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <Link to="/contact" className="text-link">{t('portfolio.request')} <span aria-hidden="true">←</span></Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Portfolio;
