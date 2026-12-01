import React from 'react';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Keyboard,
  MapPin,
  Monitor,
  Phone,
  Sparkles
} from 'lucide-react';

/** Homepage hero section with headline CTAs and educational journey dashboard. */
export default function Hero({ t, onScrollTo }) {
  const { categories } = t.heroDashboard;

  return (
    <section id="home" className="hero-section dark-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow-blob hero-glow-1" aria-hidden="true" />
      <div className="hero-glow-blob hero-glow-2" aria-hidden="true" />

      <div className="wrap hero-layout">
        <div className="hero-content">
          <div className="hero-badge rv">
            <span className="badge-pulse-dot" />
            <Sparkles size={15} className="badge-icon" aria-hidden="true" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="hero-title rv">
            <span className="hero-line">{t.h1[0]}</span>
            <span className="hero-line">{t.h1[1]}</span>
            <span className="hero-line gradient-text">{t.h1[2]}</span>
          </h1>

          <p className="hero-lead rv">{t.heroP}</p>

          <div className="hero-ctas rv">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onScrollTo('courses')}
            >
              <span>{t.explore}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-lg"
              onClick={() => onScrollTo('contact')}
            >
              <Phone size={18} aria-hidden="true" />
              <span>{t.talk}</span>
            </button>
          </div>

          <div className="hero-meta rv">
            <div className="hero-meta-item">
              <MapPin size={17} className="meta-icon" aria-hidden="true" />
              <span>{t.loc}</span>
            </div>
            <div className="hero-status-pill">
              <span className="status-dot" />
              <span>{t.admissionsOpen}</span>
            </div>
          </div>

          <div className="hero-stats-row rv">
            {t.heroStats.map((stat, i) => (
              <div key={i} className="stat-card">
                <span className="stat-val">{stat.val}</span>
                <span className="stat-lbl">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual-wrapper rv" aria-label="Educational programs and study guidance dashboard">
          <div className="hero-floating-badge badge-top">
            <div className="badge-ico-wrap blue">
              <Monitor size={18} aria-hidden="true" />
            </div>
            <div className="badge-text-group">
              <strong>{t.heroDashboard.badge1.title}</strong>
              <small>{t.heroDashboard.badge1.subtitle}</small>
            </div>
          </div>

          <div className="learning-journey-dashboard" aria-label="Educational Journey Dashboard">
            <div className="dashboard-header">
              <div className="dashboard-header-left">
                <div className="dashboard-header-icon" aria-hidden="true">
                  <BookOpen size={18} />
                </div>
                <div className="dashboard-title-wrap">
                  <h2 className="dashboard-heading">{t.heroDashboard.title}</h2>
                  <span className="dashboard-sub">{t.instituteName} · {t.tagline}</span>
                </div>
              </div>
              <div className="dashboard-status-tag">
                <span className="status-indicator-dot" />
                <span>{t.heroDashboard.status}</span>
              </div>
            </div>

            <div className="dashboard-categories-container">
              <div className="dash-cat-card cat-computer">
                <div className="dash-cat-header">
                  <div className="dash-cat-icon computer" aria-hidden="true">
                    <Monitor size={18} />
                  </div>
                  <div className="dash-cat-meta">
                    <h3 className="dash-cat-title">{categories.computer.title}</h3>
                    <p className="dash-cat-desc">{categories.computer.desc}</p>
                  </div>
                </div>
                <div className="dash-course-pills">
                  {categories.computer.courses.map((course) => (
                    <span key={course} className="dash-pill">{course}</span>
                  ))}
                </div>
              </div>

              <div className="dash-cat-card cat-cpct">
                <div className="dash-cat-header">
                  <div className="dash-cat-icon cpct" aria-hidden="true">
                    <Keyboard size={18} />
                  </div>
                  <div className="dash-cat-meta">
                    <div className="dash-cat-title-row">
                      <h3 className="dash-cat-title">{categories.cpct.title}</h3>
                      <span className="dash-code-tag">CPCT</span>
                    </div>
                    <p className="dash-cat-desc">{categories.cpct.desc}</p>
                  </div>
                </div>
                <div className="dash-course-pills">
                  {categories.cpct.skills.map((skill, idx) => (
                    <span key={idx} className="dash-pill skill">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="dash-cat-card cat-academic">
                <div className="dash-cat-header">
                  <div className="dash-cat-icon academic" aria-hidden="true">
                    <GraduationCap size={18} />
                  </div>
                  <div className="dash-cat-meta">
                    <h3 className="dash-cat-title">{categories.academic.title}</h3>
                    <p className="dash-cat-desc">{categories.academic.desc}</p>
                  </div>
                </div>
                <div className="dash-course-pills academic-pills">
                  {categories.academic.courses.map((course) => (
                    <span key={course} className="dash-pill">{course}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="hero-floating-badge badge-bottom">
            <div className="badge-ico-wrap cyan">
              <GraduationCap size={18} aria-hidden="true" />
            </div>
            <div className="badge-text-group">
              <strong>{t.heroDashboard.badge2.title}</strong>
              <small>{t.heroDashboard.badge2.subtitle}</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
