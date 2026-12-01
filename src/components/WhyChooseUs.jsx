import React from 'react';
import { RenderIcon } from '../constants/site.jsx';

const DEFAULT_ICONS = ['Building2', 'Monitor', 'Keyboard', 'GraduationCap', 'MessageCircle'];

/** Feature cards highlighting institute strengths and transparent guidance. */
export default function WhyChooseUs({ t }) {
  return (
    <section id="why" className="why-section dark-section">
      <div className="wrap">
        <div className="section-header rv">
          <span className="section-eyebrow cyan">{t.wBadge || t.tagline}</span>
          <h2 className="section-title text-white">{t.wT}</h2>
          <p className="section-subtitle text-muted-light">{t.wSub}</p>
        </div>

        <div className="why-grid">
          {t.w.map((item, idx) => {
            const iconName = item.icon || DEFAULT_ICONS[idx] || 'Check';
            return (
              <div
                key={idx}
                className={`why-card why-card-${idx} rv`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="why-card-top">
                  <div className="why-icon-wrapper">
                    <RenderIcon name={iconName} size={24} />
                  </div>
                  {item.tag && <span className="why-tag-pill">{item.tag}</span>}
                </div>
                <div className="why-content">
                  <h3 className="why-title">{item.title}</h3>
                  <p className="why-desc">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
