import React from 'react';
import { Building2, ShieldCheck } from 'lucide-react';
import { RenderIcon } from '../constants/site.jsx';

const PILLAR_ICONS = ['Monitor', 'Keyboard', 'GraduationCap', 'Users'];

/** About section highlighting institute purpose, core pillars, and verified directors. */
export default function About({ t }) {
  return (
    <section id="about" className="about-section light-section">
      <div className="wrap">
        <div className="section-header-centered rv">
          <span className="section-eyebrow">{t.aBadge || t.tagline}</span>
          <h2 className="section-title">{t.aT}</h2>
          <p className="section-subtitle">{t.aP}</p>
        </div>

        {t.aboutHighlights && (
          <div className="about-highlights-row rv">
            {t.aboutHighlights.map((hl, i) => (
              <div key={i} className="about-hl-pill">
                <span className="hl-label">{hl.label}:</span>
                <strong className="hl-val">{hl.val}</strong>
              </div>
            ))}
          </div>
        )}

        <div className="about-pillars-grid">
          {t.aboutPillars.map((pillar, i) => (
            <div key={i} className="pillar-card rv" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="pillar-card-top">
                <div className="pillar-icon-box">
                  <RenderIcon name={PILLAR_ICONS[i]} size={24} />
                </div>
                {pillar.tag && <span className="pillar-tag">{pillar.tag}</span>}
              </div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="leadership-highlight-card rv">
          <div className="leadership-card-header">
            <div className="leadership-badge">
              <Building2 size={20} aria-hidden="true" />
              <span>{t.tagline}</span>
            </div>
            <div className="leadership-verified-badge">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{t.verifiedLeadership}</span>
            </div>
          </div>
          <div className="leadership-content">
            <div className="director-slot current">
              <div className="director-status-pill current">{t.currentPeriod}</div>
              <span className="director-role-label">{t.currentDirector}</span>
              <h3 className="director-name-val">{t.directorName}</h3>
              <p className="director-place">{t.loc}</p>
            </div>
            <div className="director-divider" />
            <div className="director-slot founder">
              <div className="director-status-pill founder">{t.founderPeriod}</div>
              <span className="director-role-label">{t.founderDirector}</span>
              <h3 className="director-name-val founder">{t.founderName}</h3>
              <p className="director-place">{t.establishedYear} · {t.pachoreShort}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
