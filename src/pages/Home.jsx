import { Link } from 'react-router-dom';

const sectors = [
  'عيادات الأسنان والمراكز الطبية',
  'المطاعم والكافيهات',
  'مراكز التجميل والعناية الشخصية',
  'شركات الخدمات الصغيرة',
  'المشاريع المحلية',
];

const services = [
  ['01', 'صفحات الهبوط', 'صفحة واحدة واضحة تحوّل الزيارات إلى اتصالات وحجوزات.'],
  ['02', 'المواقع التعريفية', 'مساحة رقمية متكاملة تعرض نشاطك وخدماتك باحتراف.'],
  ['03', 'إعادة التصميم', 'تجربة أسهل وأسرع، مصممة لتعمل بسلاسة على الهاتف.'],
  ['04', 'الصيانة والتحديث', 'دعم مستمر وتحديثات مرنة تحافظ على جاهزية موقعك.'],
];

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
  return (
    <main>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-label"><span /> DESIGN. DEVELOP. GROW.</p>
            <h1>نحوّل حضور مشروعك الرقمي إلى <span>عملاء حقيقيين.</span></h1>
            <p className="hero-description">
              OMNEX شركة ناشئة متخصصة في تصميم وتطوير صفحات الهبوط والمواقع التعريفية
              للشركات الصغيرة والمشاريع المحلية في الأردن.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="primary-button">اطلب موقعك الآن <span aria-hidden="true">←</span></Link>
              <Link to="/portfolio" className="secondary-button">استكشف أعمالنا</Link>
            </div>
            <div className="hero-proof"><span className="proof-dot" /> فريق محلي في الأردن <span>·</span> حلول مصممة لنمو مشروعك</div>
          </div>

          <div className="hero-art" aria-label="تصميم واجهة موقع OMNEX" role="img">
            <div className="art-glow" />
            <div className="browser-card">
              <div className="browser-top"><span /><span /><span /><b>omnex</b></div>
              <div className="browser-content">
                <span className="mock-tag">موقعك يبدأ من هنا</span>
                <div className="mock-title">كل ما يحتاجه<br />عميلك، في مكان.</div>
                <div className="mock-lines"><i /><i /><i /></div>
                <div className="mock-action">احجز موعدك <span>←</span></div>
                <div className="mock-stats"><span><b>+٣٠٪</b>وضوح أكبر</span><span><b>٢٤/٧</b>حضور رقمي</span></div>
              </div>
            </div>
            <div className="floating-chip"><span>✦</span> تصميم يقرّب العميل</div>
            <div className="hero-orbit">OMNEX<br /><b>01 — 03</b></div>
          </div>
        </div>
        <div className="hero-bottom"><span>حلول رقمية للأعمال المحلية</span><a href="#why-website">اكتشف كيف نساعدك ↓</a></div>
      </section>

      <section className="content-section problem-section" id="why-website">
        <SectionHeading
          eyebrow="التحدي الذي نحلّه"
          title="لماذا يحتاج مشروعك إلى موقع إلكتروني؟"
          description="السوشال ميديا مهمة، لكن الاعتماد عليها وحدها قد يجعل الوصول إليك أصعب مما ينبغي."
        />
        <div className="problem-layout">
          <div className="problem-list">
            {[
              ['01', 'كل شيء موزّع', 'منشورات ومعلومات متفرقة بين Instagram وFacebook.'],
              ['02', 'تفاصيل غير واضحة', 'يصعب على العميل أن يجد خدماتك أو ساعات عملك بسرعة.'],
              ['03', 'خطوة التواصل معقدة', 'لا يعرف العميل أين يتصل أو كيف يحجز موعداً.'],
              ['04', 'فرص تضيع', 'كل استفسار لم يجد إجابته قد يصبح عميلاً لمنافسك.'],
            ].map(([number, title, text]) => (
              <article className="problem-item" key={number}>
                <span className="item-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div><span className="item-arrow">↙</span>
              </article>
            ))}
          </div>
          <article className="story-card">
            <div className="story-top"><span className="status-dot" /> مثال توضيحي</div>
            <p className="story-kicker">منشورات مبعثرة ← صفحة واحدة</p>
            <h3>عيادة أسنان في الزرقاء</h3>
            <p>بدلاً من أن يبحث المراجع بين المنشورات، يجد كل ما يحتاجه في مكان واحد.</p>
            <div className="clinic-preview">
              <div className="clinic-brand"><span>+</span><b>عيادة ابتسامة</b><small>طب الأسنان · الزرقاء</small></div>
              <div className="clinic-details"><span>خدمات العيادة</span><span>ساعات الدوام</span><span>الموقع على الخريطة</span></div>
              <div className="clinic-whatsapp">احجز عبر WhatsApp <span>↖</span></div>
            </div>
            <span className="story-caption">تصوّر تجريبي — ليس عميلاً فعلياً</span>
          </article>
        </div>
      </section>

      <section className="content-section sectors-section">
        <SectionHeading eyebrow="من نخدم" title="حلول تناسب طبيعة مشروعك" description="نبني حضوراً رقمياً عملياً للأعمال التي تخدم مجتمعها كل يوم." />
        <div className="sector-grid">
          {sectors.map((sector, index) => <div className="sector-card" key={sector}><span>0{index + 1}</span><h3>{sector}</h3><b aria-hidden="true">↙</b></div>)}
        </div>
      </section>

      <section className="content-section services-section">
        <div className="section-heading-row">
          <SectionHeading eyebrow="خدماتنا" title="من الفكرة إلى موقع جاهز" description="خدمات رقمية واضحة، تتشكل حسب احتياج عملك." />
          <Link className="text-link" to="/services">كل الخدمات <span>←</span></Link>
        </div>
        <div className="service-grid">
          {services.map(([number, title, text]) => <article className="service-card" key={number}><span className="item-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div><span className="item-arrow">↙</span></article>)}
        </div>
      </section>

      <section className="content-section why-section">
        <div className="why-intro"><p className="section-label">لماذا OMNEX؟</p><h2>فريق صغير.<br /><span>تركيز أكبر عليك.</span></h2><p>نبني حلولاً عملية للمشاريع الصغيرة، بدون تعقيد أو خطوات لا تحتاجها.</p><Link className="text-link" to="/about">تعرّف علينا <span>←</span></Link></div>
        <div className="why-points">
          <article><span>01</span><div><h3>تكاليف تشغيل مرنة</h3><p>فريق ناشئ وهيكل خفيف يساعدنا على تصميم حلول مناسبة لحجم مشروعك.</p></div></article>
          <article><span>02</span><div><h3>فريق من ٣ أشخاص</h3><p>تواصل مباشر، قرارات أسرع، واهتمام حقيقي بتفاصيل عملك.</p></div></article>
          <article><span>03</span><div><h3>أدوات حديثة وسير عمل ذكي</h3><p>نستخدم تقنيات تطوير حديثة وأدوات ذكاء اصطناعي لتسريع العمل بعناية.</p></div></article>
          <article><span>04</span><div><h3>حل يناسب نشاطك</h3><p>كل مشروع له احتياجاته؛ نبدأ بفهمها ونبني ما يخدم أهدافك فعلاً.</p></div></article>
        </div>
      </section>
      <section className="closing-cta"><p className="section-label">خطوتك التالية تبدأ هنا</p><h2>خلّينا نبني حضوراً<br />يليق بمشروعك.</h2><Link to="/contact" className="primary-button">ابدأ محادثة <span>←</span></Link></section>
    </main>
  );
}

export default Home;
