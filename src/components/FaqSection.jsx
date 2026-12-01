import React from 'react';
import { ChevronDown } from 'lucide-react';

/** Accessible FAQ accordion using CSS Grid row animation so long mobile answers never clip. */
export default function FaqSection({ t, openFaq, onToggleFaq }) {
  return (
    <section id="faq" className="faq-section light-section">
      <div className="wrap">
        <div className="section-header-centered rv">
          <span className="section-eyebrow">{t.tagline}</span>
          <h2 className="section-title">{t.faqT}</h2>
          <p className="section-subtitle">{t.faqSub}</p>
        </div>

        <div className="faq-accordion-container rv">
          {t.faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={index} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-question-btn"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-btn-${index}`}
                  onClick={() => onToggleFaq(isOpen ? null : index)}
                >
                  <span className="faq-question-text">{faq.q}</span>
                  <span className="faq-icon-holder" aria-hidden="true">
                    <ChevronDown size={20} className={`faq-chevron ${isOpen ? 'rotated' : ''}`} />
                  </span>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-btn-${index}`}
                  aria-hidden={!isOpen}
                  className="faq-answer-pane"
                >
                  <div className="faq-answer-clip">
                    <div className="faq-answer-inner">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
