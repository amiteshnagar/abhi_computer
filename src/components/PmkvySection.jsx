import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Users
} from 'lucide-react';
import { RECOGNITION_LOGO_DIMS, RenderIcon } from '../constants/site.jsx';

/** PMKVY Authorised Training Centre recognition, achievements, and skill courses section. */
export default function PmkvySection({ t, onScrollTo }) {
  const { pmkvy } = t;

  return (
    <section id="pmkvy" className="pmkvy-section light-section alt-bg">
      <div className="wrap">
        <div className="section-badge-center rv">
          <div className="pmkvy-top-badge">
            <Award size={16} aria-hidden="true" />
            <span>{pmkvy.badge}</span>
          </div>
        </div>

        <div className="pmkvy-hero-card rv">
          <div className="pmkvy-hero-header">
            <div className="pmkvy-emblem-badge" aria-label={pmkvy.emblemAria}>
              <ShieldCheck size={28} className="emblem-icon" aria-hidden="true" />
              <span className="emblem-text">PMKVY</span>
            </div>
            <div className="pmkvy-hero-titles">
              <span className="pmkvy-scheme-sub">{pmkvy.fullName}</span>
              <h2 className="pmkvy-main-heading">{pmkvy.heading}</h2>
              <p className="pmkvy-motto">{pmkvy.tagline}</p>
            </div>
          </div>

          <div className="pmkvy-hero-body">
            <p className="pmkvy-lead-text">{pmkvy.desc}</p>
            <p className="pmkvy-support-text">{pmkvy.supporting}</p>
          </div>

          <div className="pmkvy-hero-actions">
            <a
              href={pmkvy.exploreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>{pmkvy.exploreBtn}</span>
              <ExternalLink size={17} aria-hidden="true" />
            </a>
            <a
              href={pmkvy.skillIndiaHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <span>{pmkvy.skillIndiaHubBtn}</span>
              <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pmkvy-recognition-block rv">
          <div className="block-header-inline">
            <div>
              <span className="section-eyebrow">{t.tagline}</span>
              <h3 className="block-title">{pmkvy.recognitionTitle}</h3>
              <p className="block-sub">{pmkvy.recognitionSub}</p>
            </div>
            <div className="achievements-pill-badge">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{pmkvy.recognitionBadgeRight}</span>
            </div>
          </div>

          <div className="recognition-logos-grid">
            {pmkvy.recognitions.map((item, idx) => {
              const dims = RECOGNITION_LOGO_DIMS[item.logo] || { width: 120, height: 64 };
              return (
                <div key={idx} className="recognition-logo-card rv">
                  <div className="recognition-logo-wrap">
                    <img
                      src={item.logo}
                      alt={`${item.name} Logo`}
                      className="recognition-logo-img"
                      width={dims.width}
                      height={dims.height}
                      loading="lazy"
                    />
                  </div>
                  <div className="recognition-logo-info">
                    <span className="recognition-badge">{item.badge}</span>
                    <h4 className="recognition-name">{item.title}</h4>
                    <p className="recognition-desc">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pmkvy-about-box rv">
          <div className="pmkvy-about-header">
            <div className="pmkvy-about-title-group">
              <div className="about-ico-box">
                <BookOpen size={22} aria-hidden="true" />
              </div>
              <div>
                <h3 className="pmkvy-about-title">{pmkvy.aboutHeading}</h3>
                <span className="pmkvy-about-sub">{pmkvy.aboutSub}</span>
              </div>
            </div>
          </div>

          <p className="pmkvy-about-desc">{pmkvy.aboutDesc}</p>

          <div className="pmkvy-objectives-wrapper">
            <h4 className="pmkvy-obj-heading">{pmkvy.objectivesTitle}</h4>
            <div className="pmkvy-objectives-grid">
              {pmkvy.objectives.map((obj, idx) => (
                <div key={idx} className="pmkvy-obj-item">
                  <CheckCircle2 size={18} className="obj-check-icon" aria-hidden="true" />
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pmkvy-compliance-notice">
            <AlertCircle size={16} aria-hidden="true" />
            <span>{pmkvy.disclaimer}</span>
          </div>
        </div>

        <div className="pmkvy-achievements-block rv">
          <div className="block-header-inline">
            <div>
              <span className="section-eyebrow">{t.tagline}</span>
              <h3 className="block-title">{pmkvy.achievementsTitle}</h3>
              <p className="block-sub">{pmkvy.achievementsSub}</p>
            </div>
            <div className="achievements-pill-badge">
              <Award size={16} aria-hidden="true" />
              <span>{pmkvy.recordsBadgeRight}</span>
            </div>
          </div>

          <div className="pmkvy-achievements-grid">
            {pmkvy.achievements.map((item) => {
              const isLogistics = item.id === 'logistics';
              return (
                <div key={item.id} className={`achievement-card card-${item.id} rv`}>
                  <div className="achieve-card-top">
                    <div className="achieve-icon-wrapper">
                      <RenderIcon name={isLogistics ? 'Truck' : 'Sun'} size={26} />
                    </div>
                    <div className="achieve-period-tag">
                      <Calendar size={14} aria-hidden="true" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <div className="achieve-count-row">
                    <span className="achieve-big-number">{item.count}</span>
                    <span className="achieve-count-label">{item.label}</span>
                  </div>

                  <div className="achieve-card-body">
                    <div className="achieve-program-meta">
                      <h4 className="achieve-program-name">{item.program}</h4>
                      <div className="achieve-meta-badges">
                        <span className="meta-badge sector">{item.sector}</span>
                        {item.council && (
                          <span className="meta-badge council">{item.council}</span>
                        )}
                      </div>
                    </div>
                    <p className="achieve-desc">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pmkvy-courses-block rv">
          <div className="block-header-inline">
            <div>
              <span className="section-eyebrow">{t.tagline}</span>
              <h3 className="block-title">{pmkvy.coursesTitle}</h3>
              <p className="block-sub">{pmkvy.coursesSub}</p>
            </div>
            <div className="platform-disclaimer-pill" title={pmkvy.platformNote}>
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{pmkvy.platformBadge}</span>
            </div>
          </div>

          <div className="pmkvy-courses-grid">
            {pmkvy.courses.map((course) => {
              const isSolar = course.id === 'solar-pv';
              return (
                <div key={course.id} className={`featured-skill-card skill-card-${course.id} rv`}>
                  <div className="skill-card-top">
                    <div className={`skill-icon-container ${isSolar ? 'solar' : 'logistics'}`}>
                      <RenderIcon name={isSolar ? 'Zap' : 'Truck'} size={24} />
                    </div>
                    <div className="skill-duration-badge">
                      <Clock size={14} aria-hidden="true" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  <div className="skill-card-body">
                    <span className="skill-council-tag">{course.council}</span>
                    <h4 className="skill-course-title">{course.title}</h4>
                    {course.subtitle && <p className="skill-course-subtitle">{course.subtitle}</p>}
                    <p className="skill-course-desc">{course.desc}</p>

                    <div className="platform-stats-callout">
                      <div className="callout-header">
                        <span className="callout-badge-dot" />
                        <span className="callout-title">{pmkvy.platformDataTitle}</span>
                      </div>
                      <div className="callout-metrics-row">
                        <div className="metric-chip">
                          <Users size={14} aria-hidden="true" />
                          <span>{course.platformEnrolled}</span>
                        </div>
                        <div className="metric-chip">
                          <TrendingUp size={14} aria-hidden="true" />
                          <span>{course.platformUsers}</span>
                        </div>
                      </div>
                      <small className="callout-note">{pmkvy.platformDataNote}</small>
                    </div>
                  </div>

                  <div className="skill-card-footer">
                    {course.url ? (
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm skill-action-btn"
                      >
                        <span>{course.urlText}</span>
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm skill-action-btn"
                        onClick={() => onScrollTo('contact')}
                      >
                        <span>{t.talk}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
