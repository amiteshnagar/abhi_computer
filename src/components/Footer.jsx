import React from 'react';
import { ArrowUpRight, Clock, Languages, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COURSES, NAMES } from '../i18n.js';
import {
  DISPLAY_PHONE,
  Logo,
  MAIL,
  RECOGNITION_LOGO_DIMS,
  TEL_PHONE,
  WA_PHONE
} from '../constants/site.jsx';

/** 4-column institute footer with recognition strip and bilingual toggle. */
export default function Footer({ t, lang, onToggleLang, onScrollTo, onEnquireCourse }) {
  return (
    <footer className="site-footer dark-section">
      <div className="wrap footer-grid">
        <div className="footer-col col-brand">
          <div className="footer-brand">
            <Logo />
            <div>
              <span className="footer-brand-title">{t.instituteName}</span>
              <span className="footer-brand-tag">{t.tagline}</span>
            </div>
          </div>
          <p className="footer-desc">{t.fd}</p>
          <div className="footer-director-note">
            <span>{t.currentDirector}:</span> <strong>{t.directorName}</strong>
          </div>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">{t.quickLinks}</h2>
          <ul className="footer-links-list">
            {t.navIds.map((id, index) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollTo(id);
                  }}
                >
                  {t.nav[index]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">{t.courseLinks}</h2>
          <ul className="footer-links-list">
            {COURSES.map(([id]) => (
              <li key={id}>
                <button
                  type="button"
                  className="footer-course-link"
                  onClick={() => onEnquireCourse(id)}
                >
                  <span>{NAMES[id]}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col col-contact">
          <h2 className="footer-heading">{t.contactInfo}</h2>
          <div className="footer-contact-details">
            <a href={`tel:${TEL_PHONE}`} className="footer-contact-item">
              <Phone size={16} aria-hidden="true" />
              <span>{DISPLAY_PHONE}</span>
            </a>
            <a
              href={`https://wa.me/${WA_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-item"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp ({DISPLAY_PHONE})</span>
            </a>
            <a href={`mailto:${MAIL}`} className="footer-contact-item">
              <Mail size={16} aria-hidden="true" />
              <span className="email-wrap">{MAIL}</span>
            </a>
            <div className="footer-contact-item address-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{t.addr}</span>
            </div>
            <div className="footer-contact-item hours-item">
              <Clock size={16} aria-hidden="true" />
              <span>{t.hoursFooter}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-recognition-strip">
        <div className="wrap footer-rec-inner">
          <span className="footer-rec-heading">{t.recFooter}</span>
          <div className="footer-rec-logos">
            {t.pmkvy.recognitions.map((item) => {
              const dims = RECOGNITION_LOGO_DIMS[item.logo] || { footerWidth: 50, footerHeight: 26 };
              return (
                <div key={item.name} className="footer-rec-item" title={item.title}>
                  <img
                    src={item.logo}
                    alt={`${item.name} Logo`}
                    className="footer-rec-img"
                    width={dims.footerWidth}
                    height={dims.footerHeight}
                    loading="lazy"
                  />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="wrap footer-bottom-inner">
          <p className="copyright-text">
            © {new Date().getFullYear()} {t.instituteName}. {t.copyright}
          </p>
          <div className="footer-bottom-actions">
            <button type="button" className="footer-lang-btn" onClick={onToggleLang}>
              <Languages size={15} aria-hidden="true" />
              <span>{lang === 'en' ? 'हिंदी में देखें' : 'View in English'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
