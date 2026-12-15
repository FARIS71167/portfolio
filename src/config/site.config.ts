/*
 * ============================================================
 *  SITE CONFIGURATION
 * ------------------------------------------------------------
 *  ✏️  EDIT THIS FILE to change:
 *      - the browser tab title & description (SEO)
 *      - your social / contact links (shown in Navbar + Footer
 *        + Contact section)
 *      - which sections appear in the main navigation
 *
 *  This file does NOT contain your bio, projects, skills, etc.
 *  Those live in `src/data/` — see each file in that folder.
 * ============================================================
 */

export const siteConfig = {
  /** Shown in the browser tab and search engines */
  title: "Fares Al-Malki — Architectural Portfolio",
  description:
    "Architecture graduate from Taif University, accredited by the Saudi Council of Engineers. Portfolio of residential, healthcare, and community projects.",

  /** Used for the <html lang> tag. Set to "ar" for Arabic, etc. */
  locale: "en",

  /** Navigation links shown in the Navbar, in order. `href` must
   *  match a section `id` in `src/app/page.tsx`. */
  navLinks: [
    { label: "Work", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  /** Social / external links — shown in Navbar CTA, Footer, and
   *  the Contact section. Set any value to "" to hide that link. */
  socialLinks: {
    email: "eng.faers.f.e@gmail.com",
    phone: "+966531181532",
    phoneDisplay: "+966 53 118 1532",
    linkedin: "", // e.g. "https://linkedin.com/in/your-handle"
    github: "", // e.g. "https://github.com/your-handle"
    behance: "", // e.g. "https://behance.net/your-handle"
    resumeUrl: "", // link to a hosted PDF resume, if you have one
  },
};

export type SiteConfig = typeof siteConfig;
