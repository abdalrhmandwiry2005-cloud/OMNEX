import { Link } from 'react-router-dom';

function About() {
  return (
    <main className="inner-page">
      <header className="page-hero">
        <p className="section-label">من نحن / ABOUT OMNEX</p>
        <h1>نصمّم الرقمي<br /><span>ليخدم الحقيقي.</span></h1>
        <p>OMNEX شركة رقمية ناشئة بفريق من ثلاثة أشخاص، نبني حلولاً عملية للمشاريع الصغيرة والمتوسطة في الأردن.</p>
      </header>
      <section className="about-story page-section">
        <div className="about-statement"><span className="statement-mark">O.</span><p>نبدأ من الزرقاء، ونتطلع إلى خدمة مشاريع محلية في أنحاء الأردن.</p></div>
        <div className="about-copy"><p className="section-label">بداية واضحة، وشراكة حقيقية</p><h2>أنت تعرف مشروعك.<br />نحن نساعده أن يظهر.</h2><p>نؤمن أن الحضور الرقمي الجيد لا يحتاج إلى تعقيد. نستمع لما يحتاجه عملك، نتفق بوضوح على نطاق المشروع، ثم نصمّم ونطوّر موقعاً يساعد عملاءك على فهم خدماتك والتواصل معك.</p><p>نحن فريق صغير، وهذا يعني تواصلاً مباشراً واهتماماً أكبر بتفاصيل كل مشروع. نستخدم أدوات حديثة وسير عمل ذكي، مع إبقاء القرار دائماً مرتبطاً بما يناسب عملك.</p></div>
      </section>
      <section className="values-section">
        <p className="section-label">قيمنا</p><h2>طريقة عملنا جزء من الحل.</h2>
        <div className="values-grid">
          <article><span>01</span><h3>الوضوح</h3><p>نشرح ما سنبنيه وما يحتاجه المشروع من البداية.</p></article>
          <article><span>02</span><h3>الصدق في النطاق</h3><p>نتفق على المطلوب والتكلفة دون وعود غير مؤكدة.</p></article>
          <article><span>03</span><h3>أدوات حديثة</h3><p>نواكب تقنيات الويب ونستخدمها لخدمة تجربة أفضل.</p></article>
          <article><span>04</span><h3>شراكة حقيقية</h3><p>نتعامل مع كل مشروع كعمل يستحق اهتماماً وتعاوناً.</p></article>
        </div>
      </section>
      <section className="page-cta"><div><p className="section-label">لنبنِ شيئاً معاً</p><h2>عندك مشروع في بالك؟</h2><p>يسعدنا نتعرف على نشاطك ونسمع فكرتك.</p></div><Link to="/contact" className="primary-button">تواصل معنا <span>←</span></Link></section>
    </main>
  );
}

export default About;
