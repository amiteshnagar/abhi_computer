import React from 'react';
import { CheckCircle2, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { COURSE_FULL_NAMES, COURSES, NAMES } from '../i18n.js';
import { DISPLAY_PHONE, TEL_PHONE, WA_PHONE } from '../constants/site.jsx';

const MOBILE_REGEX = /^(?:\+91|91|0)?[6-9]\d{9}$/;
const UNSAFE_MARKUP_REGEX = /[<>]/;

/** Validates Indian 10-digit mobile numbers with optional +91/91/0 prefix. */
export function validateMobile(value) {
  const cleaned = value.replace(/[\s-]/g, '');
  return MOBILE_REGEX.test(cleaned);
}

/** Validates student name presence, minimum length, and absence of HTML angle brackets. */
export function validateName(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'empty';
  if (UNSAFE_MARKUP_REGEX.test(trimmed)) return 'invalid';
  const letterCount = (trimmed.match(/\p{L}/gu) || []).length;
  if (letterCount < 2) return 'invalid';
  return 'valid';
}

/** Builds a structured pre-filled WhatsApp enquiry URL. */
export function buildWhatsAppUrl(formData, t) {
  const cleanMob = formData.mob.replace(/[\s-]/g, '').slice(-10);
  const selectedCourseName = NAMES[formData.course] || formData.course;
  const fullCourseName = COURSE_FULL_NAMES[formData.course] || selectedCourseName;

  let message = `${t.msgHead}\n\n`;
  message += `• Student Name: ${formData.name.trim()}\n`;
  message += `• Mobile Number: ${cleanMob}\n`;
  message += `• Course: ${fullCourseName} (${selectedCourseName})\n`;

  if (formData.prefLang) {
    const langLabel =
      formData.prefLang === 'hi'
        ? 'Hindi (हिंदी)'
        : formData.prefLang === 'en'
        ? 'English'
        : formData.prefLang;
    message += `• Preferred Language: ${langLabel}\n`;
  }

  if (formData.msg.trim()) {
    message += `• Message: ${formData.msg.trim()}\n`;
  }

  message += `\n${t.msgTail}`;
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`;
}

/** Admission enquiry section with client-side validation and structured WhatsApp redirection. */
export default function EnquirySection({
  t,
  formData,
  setFormData,
  formErrors,
  setFormErrors,
  submittedUrl,
  setSubmittedUrl
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};

    const nameStatus = validateName(formData.name);
    if (nameStatus === 'empty') {
      errors.name = t.eName;
    } else if (nameStatus === 'invalid') {
      errors.name = t.eNameInvalid;
    }

    if (!validateMobile(formData.mob)) {
      errors.mob = t.eMob;
    }
    if (!formData.course) {
      errors.course = t.eCourse;
    }
    if (!formData.consent) {
      errors.consent = t.eConsent;
    }

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      const firstErrorField = Object.keys(errors)[0];
      const el = document.getElementById(`f-${firstErrorField}`);
      if (el) el.focus();
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(formData, t);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="enquire" className="enquiry-section dark-section">
      <div className="wrap enquiry-layout">
        <div className="enquiry-info-column rv">
          <span className="section-eyebrow cyan">{t.tagline}</span>
          <h2 className="section-title text-white">{t.fT}</h2>
          <p className="section-subtitle text-muted-light">{t.fP}</p>

          <div className="enquiry-benefits">
            {t.fBenefits.map((benefit, idx) => (
              <div key={idx} className="benefit-item">
                <div className="benefit-icon">
                  <CheckCircle2 size={18} aria-hidden="true" />
                </div>
                <div>
                  <strong>{benefit.title}</strong>
                  <p>{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="enquiry-quick-card">
            <Phone size={20} className="quick-icon" aria-hidden="true" />
            <div>
              <span className="quick-label">{t.quickPhoneLabel}</span>
              <a href={`tel:${TEL_PHONE}`} className="quick-phone-link">
                {DISPLAY_PHONE}
              </a>
            </div>
          </div>
        </div>

        <div className="enquiry-form-card rv">
          <form onSubmit={handleSubmit} noValidate className="enquiry-form">
            <div className="form-group">
              <label htmlFor="f-name" className="form-label">
                {t.name} <span className="req-star">*</span>
              </label>
              <input
                id="f-name"
                type="text"
                maxLength={80}
                autoComplete="name"
                placeholder={t.namePlaceholder}
                value={formData.name}
                aria-invalid={!!formErrors.name}
                aria-describedby={formErrors.name ? 'f-name-err' : undefined}
                className={`form-input ${formErrors.name ? 'invalid' : ''}`}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (formErrors.name) setFormErrors({ ...formErrors, name: null });
                }}
              />
              {formErrors.name && (
                <span id="f-name-err" className="form-error" role="alert">
                  {formErrors.name}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="f-mob" className="form-label">
                {t.mob} <span className="req-star">*</span>
              </label>
              <input
                id="f-mob"
                type="tel"
                maxLength={16}
                inputMode="tel"
                autoComplete="tel"
                placeholder={t.mobPlaceholder}
                value={formData.mob}
                aria-invalid={!!formErrors.mob}
                aria-describedby={formErrors.mob ? 'f-mob-err' : undefined}
                className={`form-input ${formErrors.mob ? 'invalid' : ''}`}
                onChange={(e) => {
                  setFormData({ ...formData, mob: e.target.value });
                  if (formErrors.mob) setFormErrors({ ...formErrors, mob: null });
                }}
              />
              {formErrors.mob && (
                <span id="f-mob-err" className="form-error" role="alert">
                  {formErrors.mob}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="f-course" className="form-label">
                {t.course} <span className="req-star">*</span>
              </label>
              <div className="select-wrapper">
                <select
                  id="f-course"
                  value={formData.course}
                  aria-invalid={!!formErrors.course}
                  aria-describedby={formErrors.course ? 'f-course-err' : undefined}
                  className={`form-select ${formErrors.course ? 'invalid' : ''}`}
                  onChange={(e) => {
                    setFormData({ ...formData, course: e.target.value });
                    if (formErrors.course) setFormErrors({ ...formErrors, course: null });
                  }}
                >
                  <option value="">{t.pick}</option>
                  <optgroup label={t.optgroupComputer}>
                    {COURSES.filter((c) => c[1] === 'computer').map(([id]) => (
                      <option key={id} value={id}>
                        {NAMES[id]} — {COURSE_FULL_NAMES[id]}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label={t.optgroupAcademic}>
                    {COURSES.filter((c) => c[1] === 'academic').map(([id]) => (
                      <option key={id} value={id}>
                        {NAMES[id]} — {COURSE_FULL_NAMES[id]}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
              {formErrors.course && (
                <span id="f-course-err" className="form-error" role="alert">
                  {formErrors.course}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="f-lang" className="form-label">
                {t.prefLang}
              </label>
              <div className="select-wrapper">
                <select
                  id="f-lang"
                  value={formData.prefLang}
                  className="form-select"
                  onChange={(e) => setFormData({ ...formData, prefLang: e.target.value })}
                >
                  <option value="">{t.prefLangOptions.none}</option>
                  <option value="en">{t.prefLangOptions.en}</option>
                  <option value="hi">{t.prefLangOptions.hi}</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="f-msg" className="form-label">
                {t.msg}
              </label>
              <textarea
                id="f-msg"
                rows="3"
                maxLength={400}
                placeholder={t.msgPlaceholder}
                value={formData.msg}
                className="form-textarea"
                onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
              />
            </div>

            <div className="form-group consent-group">
              <label className="checkbox-label">
                <input
                  id="f-consent"
                  type="checkbox"
                  checked={formData.consent}
                  aria-invalid={!!formErrors.consent}
                  aria-describedby={formErrors.consent ? 'f-consent-err' : undefined}
                  onChange={(e) => {
                    setFormData({ ...formData, consent: e.target.checked });
                    if (formErrors.consent) setFormErrors({ ...formErrors, consent: null });
                  }}
                />
                <span className="checkbox-text">{t.consent}</span>
              </label>
              {formErrors.consent && (
                <span id="f-consent-err" className="form-error" role="alert">
                  {formErrors.consent}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg">
              <MessageCircle size={19} aria-hidden="true" />
              <span>{t.send}</span>
            </button>

            {submittedUrl && (
              <div className="form-status-box" role="status">
                <CheckCircle2 size={20} className="status-success-icon" aria-hidden="true" />
                <div>
                  <p className="status-msg">{t.ok}</p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="status-fallback-link"
                  >
                    {t.fb}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
