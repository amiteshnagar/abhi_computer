import React from 'react';
import { AlertCircle, ArrowRight, ArrowUpRight } from 'lucide-react';
import { NAMES } from '../i18n.js';
import { RenderIcon } from '../constants/site.jsx';

const EXPLORER_OPTIONS = [
  { cat: 'computer', courses: ['dca', 'pgdca', 'photoshop', 'excel', 'tally'] },
  { cat: 'typing', courses: ['cpct'] },
  { cat: 'academic', courses: ['ba', 'bsc', 'bcom', 'ma', 'mcom'] }
];

const EXPLORER_ICONS = ['Monitor', 'Keyboard', 'GraduationCap'];

/** Interactive pathway explorer allowing students to pick computer, CPCT, or degree tracks. */
export default function CourseExplorer({
  t,
  explorerCategory,
  onSelectCategory,
  onEnquireCourse
}) {
  const currentOption = EXPLORER_OPTIONS[explorerCategory];

  return (
    <section id="explorer" className="explorer-section light-section alt-bg">
      <div className="wrap">
        <div className="section-header-centered rv">
          <span className="section-eyebrow">{t.tagline}</span>
          <h2 className="section-title">{t.xT}</h2>
          <p className="section-subtitle">{t.xSub}</p>
        </div>

        <div className="explorer-interactive-box rv">
          <div className="explorer-categories" role="tablist" aria-label="Explorer categories">
            {t.xCats.map((catLabel, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={explorerCategory === index}
                className={`explorer-cat-btn ${explorerCategory === index ? 'active' : ''}`}
                onClick={() => onSelectCategory(index)}
              >
                <div className="cat-btn-inner">
                  <RenderIcon name={EXPLORER_ICONS[index]} size={22} />
                  <span>{catLabel}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="explorer-result-card" aria-live="polite">
            <div className="result-header">
              <h3 className="result-heading">{t.xCats[explorerCategory]}</h3>
              <span className="result-count">
                {currentOption.courses.length} {t.xProgramsSuffix}
              </span>
            </div>

            <div className="explorer-chips-list">
              {currentOption.courses.map((courseId) => (
                <button
                  key={courseId}
                  type="button"
                  className="explorer-chip"
                  onClick={() => onEnquireCourse(courseId)}
                  title={`Click to enquire about ${NAMES[courseId]}`}
                >
                  <span className="chip-name">{NAMES[courseId]}</span>
                  <span className="chip-arrow">
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>

            {explorerCategory === 1 && (
              <div className="explorer-notice-box">
                <AlertCircle size={18} className="notice-icon" aria-hidden="true" />
                <p className="notice-text">{t.xNote}</p>
              </div>
            )}

            <div className="result-action-row">
              <p className="result-tip">{t.xTip}</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onEnquireCourse(currentOption.courses[0])}
              >
                <span>{t.xDirectAction}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
