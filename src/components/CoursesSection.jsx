import React from 'react';
import { ArrowUpRight, Clock, Search, X } from 'lucide-react';
import {
  COURSE_FULL_NAMES,
  COURSE_SEARCH_ALIASES,
  COURSES,
  NAMES,
  T
} from '../i18n.js';
import { RenderIcon } from '../constants/site.jsx';

/** Courses grid with category filter tabs and bilingual keyword search. */
export default function CoursesSection({
  t,
  courseFilter,
  onChangeFilter,
  searchQuery,
  onChangeSearch,
  onEnquireCourse
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCourses = COURSES.filter(([id, category]) => {
    const matchesCategory = courseFilter === 'all' || category === courseFilter;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchableText = [
      id,
      NAMES[id],
      COURSE_FULL_NAMES[id],
      T.en.cd[id],
      T.hi.cd[id],
      COURSE_SEARCH_ALIASES[id] || ''
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  const handleResetFilters = () => {
    onChangeFilter('all');
    onChangeSearch('');
  };

  return (
    <section id="courses" className="courses-section light-section">
      <div className="wrap">
        <div className="courses-header-wrapper rv">
          <div className="section-header">
            <span className="section-eyebrow">{t.tagline}</span>
            <h2 className="section-title">{t.cT}</h2>
            <p className="section-subtitle">{t.cP}</p>
          </div>

          <div className="courses-controls-col">
            <div className="courses-tabs-bar" role="tablist" aria-label="Course Categories">
              {['all', 'computer', 'academic'].map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={courseFilter === key}
                  className={`tab-btn ${courseFilter === key ? 'active' : ''}`}
                  onClick={() => onChangeFilter(key)}
                >
                  {t.tabs[key]}
                </button>
              ))}
            </div>

            <div className="course-search-box">
              <Search size={18} className="course-search-icon" aria-hidden="true" />
              <input
                id="course-search-input"
                type="search"
                value={searchQuery}
                maxLength={60}
                placeholder={t.courseSearch.placeholder}
                aria-label={t.courseSearch.ariaLabel}
                className="course-search-input"
                onChange={(e) => onChangeSearch(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="course-search-clear"
                  aria-label={t.courseSearch.clearLabel}
                  onClick={() => onChangeSearch('')}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {visibleCourses.length > 0 ? (
          <div className="courses-grid" key={`${courseFilter}-${normalizedQuery ? 'search' : 'browse'}`}>
            {visibleCourses.map(([id, category, iconName], i) => (
              <article
                key={id}
                className={`course-card card-${category}`}
                style={{ animationDelay: `${i * 45}ms` }}
              >
                <div className="course-card-top">
                  <div className={`course-icon-container ${category}`}>
                    <RenderIcon name={iconName} size={28} />
                  </div>
                  <span className={`course-category-tag ${category}`}>
                    {category === 'computer' ? t.catLabels.computer : t.catLabels.academic}
                  </span>
                </div>

                <div className="course-card-body">
                  <h3 className="course-title">{NAMES[id]}</h3>
                  <p className="course-full-name">{COURSE_FULL_NAMES[id]}</p>
                  <p className="course-desc">{t.cd[id]}</p>
                </div>

                <div className="course-card-footer">
                  <span className="course-fee-hint">
                    <Clock size={14} aria-hidden="true" />
                    {t.feeNote}
                  </span>
                  <button
                    type="button"
                    className="course-action-btn"
                    onClick={() => onEnquireCourse(id)}
                    aria-label={`Enquire about ${NAMES[id]}`}
                  >
                    <span>{t.ask}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="courses-empty-state" role="status">
            <p className="courses-empty-title">{t.courseSearch.noResultsTitle}</p>
            <p className="courses-empty-desc">{t.courseSearch.noResultsDesc}</p>
            <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
              {t.courseSearch.resetBtn}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
