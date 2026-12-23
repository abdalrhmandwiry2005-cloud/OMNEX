import { useState } from 'react';
import { useLanguage } from '../context/useLanguage';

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
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const serviceOptions = t('contact.serviceOptions');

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
    if (!form.name.trim()) nextErrors.name = t('contact.validation.name');
    if (!form.business.trim()) nextErrors.business = t('contact.validation.business');
    if (!/^[+\d\s()-]{8,20}$/.test(form.phone.trim())) nextErrors.phone = t('contact.validation.phone');
    if (!form.service) nextErrors.service = t('contact.validation.service');
    if (form.details.trim().length < 10) nextErrors.details = t('contact.validation.details');
    setErrors(nextErrors);
    setSubmitError('');
    setSubmitted(false);
    if (Object.keys(nextErrors).length > 0) return;

    const messages = t('contact.messages');
    const message = [
      messages.greeting,
      `${messages.name}: ${form.name.trim()}`,
      `${messages.business}: ${form.business.trim()}`,
      `${messages.phone}: ${form.phone.trim()}`,
      `${messages.service}: ${form.service}`,
      `${messages.details}: ${form.details.trim()}`,
    ].join('\n');
    const nextWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: t('contact.emailSubject'),
          from_name: t('contact.emailName'),
          name: form.name.trim(),
          business: form.business.trim(),
          phone: form.phone.trim(),
          service: form.service,
          message: form.details.trim(),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || t('contact.web3formsError'));
      }

      setWhatsappUrl(nextWhatsappUrl);
      setSubmitted(true);
      window.open(nextWhatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      setSubmitError(t('contact.sendError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="inner-page">
      <header className="page-hero contact-hero">
        <p className="section-label">{t('contact.heroEyebrow')}</p>
        <h1>{t('contact.heroTitle')}<br /><span>{t('contact.heroTitleHighlight')}</span></h1>
        <p>{t('contact.heroDescription')}</p>
      </header>
      <section className="contact-layout page-section">
        <form className="contact-form" id="contact-form" onSubmit={submitForm} noValidate>
          <div className="form-heading"><p className="section-label">{t('contact.formEyebrow')}</p><h2>{t('contact.formTitle')}</h2><p>{t('contact.requiredNote')}</p></div>
          <div className="form-grid">
            <label>{t('contact.name')} <span>*</span><input name="name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} placeholder={t('contact.namePlaceholder')} />{errors.name && <small id="name-error">{errors.name}</small>}</label>
            <label>{t('contact.business')} <span>*</span><input name="business" value={form.business} onChange={updateField} aria-invalid={Boolean(errors.business)} aria-describedby={errors.business ? 'business-error' : undefined} placeholder={t('contact.businessPlaceholder')} />{errors.business && <small id="business-error">{errors.business}</small>}</label>
            <label>{t('contact.phone')} <span>*</span><input name="phone" type="tel" inputMode="tel" value={form.phone} onChange={updateField} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} placeholder={t('contact.phonePlaceholder')} />{errors.phone && <small id="phone-error">{errors.phone}</small>}</label>
            <label>{t('contact.service')} <span>*</span><select name="service" value={form.service} onChange={updateField} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? 'service-error' : undefined}><option value="">{t('contact.chooseService')}</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select>{errors.service && <small id="service-error">{errors.service}</small>}</label>
            <label className="form-wide">{t('contact.details')} <span>*</span><textarea name="details" value={form.details} onChange={updateField} rows="5" aria-invalid={Boolean(errors.details)} aria-describedby={errors.details ? 'details-error' : undefined} placeholder={t('contact.detailsPlaceholder')} />{errors.details && <small id="details-error">{errors.details}</small>}</label>
          </div>
          <button type="submit" className="primary-button form-submit" disabled={isSubmitting}>
            {isSubmitting ? t('contact.submitting') : t('contact.submit')} {!isSubmitting && <span aria-hidden="true">←</span>}
          </button>
          {submitError && <p className="form-error" role="alert">{submitError}</p>}
          {submitted && (
            <div className="form-success" role="status">
              <p>{t('contact.success')}</p>
              <a className="primary-button whatsapp-fallback" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                {t('contact.whatsappFallback')} <span aria-hidden="true">←</span>
              </a>
            </div>
          )}
        </form>
        <aside className="contact-aside">
          <p className="section-label">{t('contact.directEyebrow')}</p><h2>{t('contact.directTitle')}</h2><p>{t('contact.directDescription')}</p>
          <a className="contact-action" href="#contact-form"><span className="action-icon">W</span><span><b>WhatsApp</b><small>{t('contact.whatsapp')}</small></span><i aria-hidden="true">↙</i></a>
          <a className="contact-action" href="mailto:hello@omnex.example"><span className="action-icon">@</span><span><b>{t('contact.email')}</b><small>{t('contact.emailNote')}</small></span><i aria-hidden="true">↙</i></a>
          <div className="contact-location"><span aria-hidden="true">⌖</span><p>{t('contact.location')}<br /><small>{t('contact.locationNote')}</small></p></div>
        </aside>
      </section>
    </main>
  );
}

export default Contact;
