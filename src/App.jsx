import React, { useCallback, useEffect, useState } from 'react';
import { T } from './i18n.js';
import { NAV_SECTION_IDS } from './constants/site.jsx';
import { useScrollReveal } from './hooks/useScrollReveal.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import JourneyTimeline from './components/JourneyTimeline.jsx';
import PmkvySection from './components/PmkvySection.jsx';
import CoursesSection from './components/CoursesSection.jsx';
import CourseExplorer from './components/CourseExplorer.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import FaqSection from './components/FaqSection.jsx';
import EnquirySection from './components/EnquirySection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [lang, setLang] = useState('en');
  const t = T[lang];

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  const [courseFilter, setCourseFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [explorerCategory, setExplorerCategory] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const [formData, setFormData] = useState({
    name: '',
    mob: '',
    course: '',
    prefLang: '',
    msg: '',
    consent: false
  });
  const [formErrors, setFormErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState(null);

  const containerRef = useScrollReveal();

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    NAV_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const scrollTo = useCallback((id) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleEnquireCourse = useCallback(
    (courseId) => {
      setFormData((prev) => ({ ...prev, course: courseId }));
      scrollTo('enquire');
      setTimeout(() => {
        const input = document.getElementById('f-name');
        if (input) input.focus();
      }, 500);
    },
    [scrollTo]
  );

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

  return (
    <div className={`app-root ${lang === 'hi' ? 'lang-hi' : 'lang-en'}`} ref={containerRef}>
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <Navbar
        t={t}
        lang={lang}
        onToggleLang={toggleLanguage}
        scrolled={scrolled}
        activeNav={activeNav}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onScrollTo={scrollTo}
      />

      <main id="main-content">
        <Hero t={t} onScrollTo={scrollTo} />
        <About t={t} />
        <JourneyTimeline t={t} />
        <PmkvySection t={t} onScrollTo={scrollTo} />
        <CoursesSection
          t={t}
          courseFilter={courseFilter}
          onChangeFilter={setCourseFilter}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          onEnquireCourse={handleEnquireCourse}
        />
        <CourseExplorer
          t={t}
          explorerCategory={explorerCategory}
          onSelectCategory={setExplorerCategory}
          onEnquireCourse={handleEnquireCourse}
        />
        <WhyChooseUs t={t} />
        <FaqSection t={t} openFaq={openFaq} onToggleFaq={setOpenFaq} />
        <EnquirySection
          t={t}
          formData={formData}
          setFormData={setFormData}
          formErrors={formErrors}
          setFormErrors={setFormErrors}
          submittedUrl={submittedUrl}
          setSubmittedUrl={setSubmittedUrl}
        />
        <ContactSection t={t} onScrollTo={scrollTo} />
      </main>

      <Footer
        t={t}
        lang={lang}
        onToggleLang={toggleLanguage}
        onScrollTo={scrollTo}
        onEnquireCourse={handleEnquireCourse}
      />
    </div>
  );
}
