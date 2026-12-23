import { Link } from 'react-router-dom';

const services = [
  {
    number: '01',
    title: 'صفحات الهبوط',
    english: 'Landing Pages',
    description: 'صفحات مخصصة لعرض خدمة أو منتج وتحفيز الزائر على اتخاذ إجراء واضح.',
    details: ['اتصال أو حجز مباشر', 'تكامل WhatsApp', 'تصميم متجاوب مع الهاتف'],
    price: 'تقديرياً تبدأ من ١٠٠ د.أ',
  },
  {
    number: '02',
    title: 'المواقع التعريفية',
    english: 'Business Websites',
    description: 'مواقع متعددة الصفحات تعرض شركتك وخدماتك ومعلومات التواصل باحترافية.',
    details: ['تعريف بالشركة والخدمات', 'معلومات الموقع والتواصل', 'تجربة واضحة وسهلة'],
    price: 'تقديرياً تبدأ من ٢٠٠ د.أ',
  },
  {
    number: '03',
    title: 'إعادة التصميم',
    english: 'Website Redesign',
    description: 'تحديث موقعك الحالي وتحسين تجربة المستخدم والسرعة والتجاوب مع الهاتف.',
    details: ['مظهر حديث ومتناسق', 'تحسين تجربة التصفح', 'تصميم مناسب للشاشات المختلفة'],
    price: 'تُحدد حسب نطاق العمل',
  },
  {
    number: '04',
    title: 'الصيانة والتحديث',
    english: 'Maintenance',
    description: 'دعم وتحديثات مستمرة تساعد على بقاء موقعك محدّثاً وجاهزاً.',
    details: ['تحديث المحتوى', 'دعم فني حسب الاتفاق', 'اشتراك شهري مرن عند الحاجة'],
    price: 'تقديرياً تبدأ من ١٥ د.أ شهرياً',
  },
];

function Services() {
  return (
    <main className="inner-page">
      <header className="page-hero">
        <p className="section-label">خدمات OMNEX / SERVICES</p>
        <h1>حلول رقمية<br /><span>على قدّ احتياجك.</span></h1>
        <p>من صفحة هبوط بسيطة إلى موقع متكامل — نختار معك ما يخدم مشروعك فعلاً.</p>
      </header>
      <section className="page-section">
        <div className="service-detail-grid">
          {services.map((service) => (
            <article className="service-detail-card" key={service.number}>
              <div className="detail-card-top"><span className="item-number">{service.number}</span><span className="english-label">{service.english}</span></div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <ul>{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <div className="price-note">{service.price}</div>
            </article>
          ))}
        </div>
        <p className="pricing-disclaimer">الأسعار المذكورة تقديرية وليست عرضاً نهائياً. نخصص السعر والباقات حسب متطلبات كل مشروع ونطاق العمل.</p>
      </section>
      <section className="page-cta"><div><p className="section-label">نناقش احتياجك</p><h2>مش متأكد أي خدمة تناسبك؟</h2><p>احكِ لنا عن مشروعك ونساعدك على اختيار نقطة البداية.</p></div><Link to="/contact" className="primary-button">تواصل معنا <span>←</span></Link></section>
    </main>
  );
}

export default Services;
