import { useState } from 'react';

const WEB3FORMS_ACCESS_KEY = '2d582850-39fc-4879-8db2-49d15d339d08';
const WHATSAPP_NUMBER = '962791237130';

const initialForm = {
  name: '',
  business: '',
  phone: '',
  service: '',
  details: '',
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSubmitError('');
    setWhatsappUrl('');
    setSubmitted(false);
  };

  const submitForm = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'يرجى كتابة الاسم.';
    if (!form.business.trim()) nextErrors.business = 'يرجى كتابة اسم المشروع أو النشاط.';
    if (!/^[+\d\s()-]{8,20}$/.test(form.phone.trim())) nextErrors.phone = 'يرجى إدخال رقم هاتف صحيح.';
    if (!form.service) nextErrors.service = 'يرجى اختيار نوع الخدمة.';
    if (form.details.trim().length < 10) nextErrors.details = 'أضف تفاصيل مختصرة (١٠ أحرف على الأقل).';
    setErrors(nextErrors);
    setSubmitError('');
    setSubmitted(false);
    if (Object.keys(nextErrors).length > 0) return;

    const message = [
      'مرحباً OMNEX، أود الاستفسار عن مشروع:',
      `الاسم: ${form.name.trim()}`,
      `اسم المشروع / النشاط: ${form.business.trim()}`,
      `رقم الهاتف / WhatsApp: ${form.phone.trim()}`,
      `الخدمة المطلوبة: ${form.service}`,
      `التفاصيل: ${form.details.trim()}`,
    ].join('\n');
    const nextWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'طلب جديد من موقع OMNEX',
          from_name: 'OMNEX Website',
          name: form.name.trim(),
          business: form.business.trim(),
          phone: form.phone.trim(),
          service: form.service,
          message: form.details.trim(),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'تعذر إرسال الطلب.');
      }

      setWhatsappUrl(nextWhatsappUrl);
      setSubmitted(true);
      window.open(nextWhatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      setSubmitError('تعذر إرسال طلبك عبر البريد. تحقق من اتصال الإنترنت وحاول مجدداً.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="inner-page">
      <header className="page-hero contact-hero">
        <p className="section-label">تواصل معنا / LET'S TALK</p>
        <h1>خلّينا نحكي<br /><span>عن مشروعك.</span></h1>
        <p>أرسل لنا نبذة عن نشاطك وما تحتاجه. سنتعرّف على فكرتك ونناقش الخطوة المناسبة.</p>
      </header>
      <section className="contact-layout page-section">
        <form className="contact-form" id="contact-form" onSubmit={submitForm} noValidate>
          <div className="form-heading"><p className="section-label">نموذج التواصل</p><h2>أخبرنا عن مشروعك</h2><p>الحقول المعلّمة مطلوبة.</p></div>
          <div className="form-grid">
            <label>الاسم <span>*</span><input name="name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} placeholder="اسمك الكامل" />{errors.name && <small id="name-error">{errors.name}</small>}</label>
            <label>اسم المشروع / النشاط <span>*</span><input name="business" value={form.business} onChange={updateField} aria-invalid={Boolean(errors.business)} aria-describedby={errors.business ? 'business-error' : undefined} placeholder="اسم نشاطك التجاري" />{errors.business && <small id="business-error">{errors.business}</small>}</label>
            <label>رقم الهاتف / WhatsApp <span>*</span><input name="phone" type="tel" inputMode="tel" value={form.phone} onChange={updateField} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} placeholder="+962 7X XXX XXXX" />{errors.phone && <small id="phone-error">{errors.phone}</small>}</label>
            <label>نوع الخدمة المطلوبة <span>*</span><select name="service" value={form.service} onChange={updateField} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? 'service-error' : undefined}><option value="">اختر الخدمة</option><option>صفحة هبوط</option><option>موقع تعريفي</option><option>إعادة تصميم</option><option>صيانة وتحديث</option><option>لست متأكداً بعد</option></select>{errors.service && <small id="service-error">{errors.service}</small>}</label>
            <label className="form-wide">تفاصيل مختصرة <span>*</span><textarea name="details" value={form.details} onChange={updateField} rows="5" aria-invalid={Boolean(errors.details)} aria-describedby={errors.details ? 'details-error' : undefined} placeholder="ما الذي يقدمه مشروعك؟ وما الذي تتطلع إلى تحقيقه؟" />{errors.details && <small id="details-error">{errors.details}</small>}</label>
          </div>
          <button type="submit" className="primary-button form-submit" disabled={isSubmitting}>
            {isSubmitting ? 'جاري الإرسال...' : 'إرسال الطلب'} {!isSubmitting && <span>←</span>}
          </button>
          {submitError && <p className="form-error" role="alert">{submitError}</p>}
          {submitted && (
            <div className="form-success" role="status">
              <p>تم إرسال طلبك بنجاح عبر البريد. إذا لم تُفتح WhatsApp تلقائياً، يمكنك المتابعة من هنا.</p>
              <a className="primary-button whatsapp-fallback" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                إرسال عبر WhatsApp الآن <span>←</span>
              </a>
            </div>
          )}
        </form>
        <aside className="contact-aside">
          <p className="section-label">تواصل مباشر</p><h2>نحن هنا لنسمعك.</h2><p>بيانات التواصل أدناه أمثلة مؤقتة — استبدلها برقم WhatsApp والبريد الحقيقيين قبل نشر الموقع.</p>
          <a className="contact-action" href="#contact-form"><span className="action-icon">W</span><span><b>WhatsApp</b><small>أضف رقم التواصل الحقيقي لاحقاً</small></span><i>↙</i></a>
          <a className="contact-action" href="mailto:hello@omnex.example"><span className="action-icon">@</span><span><b>البريد الإلكتروني</b><small>hello@omnex.example — عنوان تجريبي</small></span><i>↙</i></a>
          <div className="contact-location"><span>⌖</span><p>الزرقاء، الأردن<br /><small>نخدم المشاريع المحلية في الأردن</small></p></div>
        </aside>
      </section>
    </main>
  );
}

export default Contact;
