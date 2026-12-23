import { Link } from 'react-router-dom';

const concepts = [
  {
    number: '01',
    kind: 'نموذج تجريبي / Concept',
    title: 'نموذج عيادة أسنان',
    english: 'Dental Clinic Landing Page',
    summary: 'صفحة تجمع الخدمات وساعات العمل والموقع مع حجز مباشر عبر WhatsApp.',
    tags: ['حجز مباشر', 'الخدمات', 'الموقع'],
    variant: 'dental',
    previewTitle: 'ابتسامتك تبدأ هنا',
    previewText: 'رعاية متكاملة لابتسامة صحية',
    previewAction: 'احجز موعدك',
  },
  {
    number: '02',
    kind: 'نموذج تجريبي / Concept',
    title: 'نموذج مطعم وكافيه',
    english: 'Restaurant & Café Website',
    summary: 'موقع يعرض قائمة الطعام والأجواء والموقع ومعلومات التواصل.',
    tags: ['قائمة الطعام', 'الموقع', 'التواصل'],
    variant: 'restaurant',
    previewTitle: 'نكهة تجمعنا',
    previewText: 'أطباق طازجة، لحظات أجمل',
    previewAction: 'اكتشف القائمة',
  },
  {
    number: '03',
    kind: 'نموذج تجريبي / Concept',
    title: 'نموذج شركة خدمات',
    english: 'Local Service Business Website',
    summary: 'واجهة مرتبة للخدمات ومؤشرات الثقة وطلب عرض سعر بسهولة.',
    tags: ['الخدمات', 'نبذة عنا', 'اطلب عرض سعر'],
    variant: 'business',
    previewTitle: 'خدمة تثق بها',
    previewText: 'حلول عملية، من فريق قريب منك',
    previewAction: 'اطلب عرض سعر',
  },
];

function Portfolio() {
  return (
    <main className="inner-page">
      <header className="page-hero">
        <p className="section-label">أعمالنا / SELECTED CONCEPTS</p>
        <h1>أفكار رقمية،<br /><span>مصممة للواقع.</span></h1>
        <p>نماذج تصورية توضّح كيف يمكن لموقع منظم أن يقدّم مشروعك — جميعها مفاهيم تجريبية وليست مشاريع لعملاء فعليين.</p>
      </header>
      <section className="page-section">
        <div className="portfolio-grid">
          {concepts.map((concept) => (
            <article className="portfolio-card" key={concept.number}>
              <div className={`concept-preview ${concept.variant}`}>
                <div className="concept-browser"><span /><span /><span /><small>concept preview</small></div>
                <div className="concept-site">
                  <div className="concept-site-nav"><b>{concept.variant === 'dental' ? 'ابتسامة' : concept.variant === 'restaurant' ? 'دار النكهة' : 'إنجاز'}</b><span>الرئيسية خدمات تواصل</span></div>
                  <div className="concept-site-copy"><i>{concept.kind}</i><strong>{concept.previewTitle}</strong><p>{concept.previewText}</p><b>{concept.previewAction} ←</b></div>
                  <div className="concept-site-blocks"><span /><span /><span /></div>
                </div>
                <span className="concept-mark">CONCEPT</span>
              </div>
              <div className="portfolio-card-body">
                <div className="portfolio-card-meta"><span>{concept.kind}</span><b>{concept.number}</b></div>
                <h2>{concept.title}</h2><p className="english-label">{concept.english}</p>
                <p className="portfolio-summary">{concept.summary}</p>
                <div className="tag-list">{concept.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <Link to="/contact" className="text-link">اطلب تصميماً مشابهاً <span>←</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Portfolio;
