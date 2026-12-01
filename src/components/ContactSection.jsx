import React from 'react';
import { ArrowRight, Building2, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DISPLAY_PHONE, MAIL, MAP, TEL_PHONE, WA_PHONE } from '../constants/site.jsx';

/** Contact action cards and institute campus summary banner. */
export default function ContactSection({ t, onScrollTo }) {
  return (
    <section id="contact" className="contact-section light-section">
      <div className="wrap">
        <div className="section-header-centered rv">
          <span className="section-eyebrow">{t.tagline}</span>
          <h2 className="section-title">{t.cT2}</h2>
          <p className="section-subtitle">{t.cSub}</p>
        </div>

        <div className="contact-cards-grid">
          <a href={`tel:${TEL_PHONE}`} className="contact-card rv">
            <div className="contact-card-icon blue">
              <Phone size={24} aria-hidden="true" />
            </div>
            <div className="contact-card-content">
              <span className="contact-card-label">{t.call}</span>
              <strong className="contact-card-value">{DISPLAY_PHONE}</strong>
              <span className="contact-card-hint">{t.callHint}</span>
            </div>
            <ArrowRight size={18} className="card-arrow" aria-hidden="true" />
          </a>

          <a
            href={`https://wa.me/${WA_PHONE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card rv"
          >
            <div className="contact-card-icon green">
              <MessageCircle size={24} aria-hidden="true" />
            </div>
            <div className="contact-card-content">
              <span className="contact-card-label">{t.wa}</span>
              <strong className="contact-card-value">{DISPLAY_PHONE}</strong>
              <span className="contact-card-hint">{t.waHint}</span>
            </div>
            <ArrowRight size={18} className="card-arrow" aria-hidden="true" />
          </a>

          <a href={`mailto:${MAIL}`} className="contact-card rv">
            <div className="contact-card-icon cyan">
              <Mail size={24} aria-hidden="true" />
            </div>
            <div className="contact-card-content">
              <span className="contact-card-label">{t.email}</span>
              <strong className="contact-card-value email-text">{MAIL}</strong>
              <span className="contact-card-hint">{t.emailHint}</span>
            </div>
            <ArrowRight size={18} className="card-arrow" aria-hidden="true" />
          </a>

          <a href={MAP} target="_blank" rel="noopener noreferrer" className="contact-card rv">
            <div className="contact-card-icon purple">
              <MapPin size={24} aria-hidden="true" />
            </div>
            <div className="contact-card-content">
              <span className="contact-card-label">{t.map}</span>
              <strong className="contact-card-value address-text">{t.addr}</strong>
              <span className="contact-card-hint">{t.mapHint}</span>
            </div>
            <ExternalLink size={18} className="card-arrow" aria-hidden="true" />
          </a>
        </div>

        <div className="campus-banner-card rv">
          <div className="campus-banner-info">
            <div className="campus-icon">
              <Building2 size={28} aria-hidden="true" />
            </div>
            <div>
              <h3 className="campus-title">{t.instituteName}</h3>
              <address className="campus-address">
                <span>{t.addr}</span>
                <span className="campus-director">
                  {t.currentDirector}: {t.directorName}
                </span>
              </address>
            </div>
          </div>
          <div className="campus-banner-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onScrollTo('enquire')}
            >
              <span>{t.enq}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <a
              href={MAP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <MapPin size={17} aria-hidden="true" />
              <span>{t.map}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
