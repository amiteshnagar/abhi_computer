# Abhi Computer Center Website

Official website for **Abhi Computer Center** (Pachore, Madhya Pradesh — Est. 2016), built with React + Vite.

- **Live Website:** [https://abhicomputerweb.netlify.app/](https://abhicomputerweb.netlify.app/)
- **Repository:** [https://github.com/amiteshnagar/abhi_computer.git](https://github.com/amiteshnagar/abhi_computer.git)

## Key Features

- **11 Unique Programs:**
  - **Computer Skills (6):** DCA, PGDCA, CPCT, Adobe Photoshop, Microsoft Excel, Tally Prime
  - **Academic Degree Guidance (5):** BA, BSc, BCom, MA, MCom
- **Bilingual Support (English & Hindi):** Full live language switcher using Plus Jakarta Sans & Noto Sans Devanagari.
- **Interactive Course Discovery:** Category filter tabs (`All`, `Computer Skills`, `Academic Degrees`), cross-language keyword search (English & Hindi), and Interactive Course Explorer.
- **PMKVY Recognition & Institute Heritage:** Verified leadership timeline (`2016–2020: Sanjay Nagar`, `2021–Present: Sandeep Nagar`), Authorised PMKVY Training Centre details, PMKVY/Skill India/NSDC logos, and historical training achievements (`600+ Logistics 2018–2020`, `400+ Solar PV 2025`).
- **Frontend-Only WhatsApp Enquiry:** Validated admission enquiry form with Indian mobile validation, optional preferred language, and pre-filled WhatsApp message generation (`+91 7000636271`) — zero personal data stored on the website.
- **Security & SEO:** Netlify HTTP security headers in `public/_headers` (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), JSON-LD `EducationalOrganization` schema, `robots.txt`, and `sitemap.xml`.

## Project Structure

```text
index.html              SEO metadata, Open Graph, and JSON-LD schema
public/
  _headers              Netlify security and caching headers
  images/               Institute logo and PMKVY / Skill India / NSDC logos
  robots.txt
  sitemap.xml
src/
  App.jsx               Main composition root
  i18n.js               Bilingual EN/HI dictionary and course search aliases
  styles.css            Design system, responsive layout, and animations
  constants/site.jsx    Contact constants, icons, and brand Logo component
  hooks/useScrollReveal.js
  components/           Navbar, Hero, About, JourneyTimeline, PmkvySection,
                        CoursesSection, CourseExplorer, WhyChooseUs,
                        FaqSection, EnquirySection, ContactSection, Footer
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production (outputs to `dist/`):

```bash
npm run build
npm run preview
```

## Deployment (GitHub + Netlify)

1. Push commits to the `main` branch of `https://github.com/amiteshnagar/abhi_computer.git`.
2. Netlify builds with `npm run build` and publishes `dist/` (including `dist/_headers` for security & cache headers) to [https://abhicomputerweb.netlify.app/](https://abhicomputerweb.netlify.app/).

## Notes

- Enquiries redirect through a prefilled WhatsApp message; no backend, database, or user tracking is used.
- Course fees, durations, and eligibility details are intentionally omitted; students are directed to contact the institute for current details.
