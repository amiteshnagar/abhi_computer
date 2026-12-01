import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Languages,
  Menu,
  MessageCircle,
  Phone,
  X
} from 'lucide-react';
import { DISPLAY_PHONE, Logo, TEL_PHONE, WA_PHONE } from '../constants/site.jsx';

/** Sticky desktop and mobile header with accessible slide-down navigation drawer. */
export default function Navbar({
  t,
  lang,
  onToggleLang,
  scrolled,
  activeNav,
  menuOpen,
  onToggleMenu,
  onScrollTo
}) {
  const drawerTabIndex = menuOpen ? 0 : -1;

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container wrap">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('home');
          }}
        >
          <Logo />
          <div className="brand-text">
            <span className="brand-title">{t.instituteName}</span>
            <span className="brand-tagline">{t.tagline}</span>
          </div>
        </a>

        <nav className="desktop-nav" aria-label="Main Navigation">
          {t.navIds.map((id, index) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeNav === id ? 'active' : ''}`}
              aria-current={activeNav === id ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onScrollTo(id);
              }}
            >
              {t.nav[index]}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="lang-toggle-btn"
            onClick={onToggleLang}
            aria-label={`Switch language to ${lang === 'en' ? 'Hindi' : 'English'}`}
          >
            <Languages size={17} aria-hidden="true" />
            <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary nav-enquire-btn"
            onClick={() => onScrollTo('enquire')}
          >
            <span>{t.enq}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="mobile-burger-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.closeMenu : t.menu}
            onClick={onToggleMenu}
          >
            {menuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav-inner wrap">
          <div className="mobile-nav-links">
            {t.navIds.map((id, index) => (
              <a
                key={id}
                href={`#${id}`}
                tabIndex={drawerTabIndex}
                className={`mobile-nav-link ${activeNav === id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onScrollTo(id);
                }}
              >
                <span>{t.nav[index]}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="mobile-drawer-footer">
            <button
              type="button"
              tabIndex={drawerTabIndex}
              className="btn btn-primary btn-block"
              onClick={() => onScrollTo('enquire')}
            >
              <span>{t.enq}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>

            <div className="mobile-contact-quick">
              <a href={`tel:${TEL_PHONE}`} tabIndex={drawerTabIndex} className="mobile-quick-link">
                <Phone size={16} aria-hidden="true" />
                <span>{DISPLAY_PHONE}</span>
              </a>
              <a
                href={`https://wa.me/${WA_PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={drawerTabIndex}
                className="mobile-quick-link"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
