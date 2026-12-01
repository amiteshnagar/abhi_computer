import React from 'react';
import { Calendar } from 'lucide-react';

/** Institute heritage and leadership timeline section. */
export default function JourneyTimeline({ t }) {
  return (
    <section id="journey" className="journey-section dark-section">
      <div className="wrap">
        <div className="section-header rv">
          <span className="section-eyebrow cyan">{t.jBadge || t.tagline}</span>
          <h2 className="section-title text-white">{t.jT}</h2>
          <p className="section-subtitle text-muted-light">{t.jSub}</p>
        </div>

        <div className="timeline-container rv">
          <div className="timeline-track-line" aria-hidden="true" />
          <div className="timeline-cards-grid">
            {t.tl.map((step, i) => (
              <div key={i} className={`timeline-step-card step-${i} rv`}>
                <div className="step-node-indicator">
                  <span className="node-dot" />
                  <span className="node-glow" />
                </div>
                <div className="step-header-meta">
                  <div className="step-period-badge">
                    <Calendar size={15} aria-hidden="true" />
                    <span>{step.period}</span>
                  </div>
                  {step.tag && <span className="step-tag-pill">{step.tag}</span>}
                </div>
                <h3 className="step-role-title">{step.role}</h3>
                {step.subtitle && <p className="step-subtitle">{step.subtitle}</p>}
                <p className="step-description">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
