import React from 'react';
import {
  Monitor,
  Laptop,
  Keyboard,
  Palette,
  FileSpreadsheet,
  Receipt,
  GraduationCap,
  FlaskConical,
  Calculator,
  BookOpen,
  Briefcase,
  Compass,
  ShieldCheck,
  Award,
  Clock,
  Users,
  Building2,
  Calendar,
  MessageCircle,
  Sun,
  Truck,
  Zap,
  TrendingUp,
  Check
} from 'lucide-react';

export const WA_PHONE = '917000636271';
export const TEL_PHONE = '+917000636271';
export const DISPLAY_PHONE = '+91 7000636271';
export const MAIL = 'abhicomputer312377@gmail.com';
export const MAP =
  'https://www.google.com/maps/search/?api=1&query=Abhi%20Computer%20Center%2C%20Near%20Railway%20Crossing%2C%20New%20Colony%2C%20Pachore%2C%20Madhya%20Pradesh%2C%20India';

export const NAV_SECTION_IDS = ['home', 'about', 'pmkvy', 'courses', 'explorer', 'why', 'faq', 'contact'];

export const RECOGNITION_LOGO_DIMS = {
  '/images/pmkvy-logo.png': { width: 144, height: 64, footerWidth: 58, footerHeight: 26 },
  '/images/skill-india-logo.jpg': { width: 90, height: 64, footerWidth: 37, footerHeight: 26 },
  '/images/nsdc-logo.png': { width: 139, height: 64, footerWidth: 57, footerHeight: 26 }
};

export const ICONS = {
  Monitor,
  Laptop,
  Keyboard,
  Palette,
  FileSpreadsheet,
  Receipt,
  GraduationCap,
  FlaskConical,
  Calculator,
  BookOpen,
  Briefcase,
  Compass,
  ShieldCheck,
  Award,
  Clock,
  Users,
  Building2,
  Calendar,
  MessageCircle,
  Sun,
  Truck,
  Zap,
  TrendingUp,
  Check
};

/** Renders a Lucide icon by name with a safe fallback. */
export function RenderIcon({ name, size = 24, className = '' }) {
  const IconComponent = ICONS[name] || Compass;
  return <IconComponent size={size} className={className} aria-hidden="true" />;
}

/** Official Abhi Computer Center logo mark. */
export function Logo() {
  return (
    <div className="brand-logo" aria-hidden="true">
      <img
        src="/images/abhi-computer-center-logo.png"
        alt=""
        className="navbar-logo-img"
        width="44"
        height="29"
        loading="eager"
      />
    </div>
  );
}
