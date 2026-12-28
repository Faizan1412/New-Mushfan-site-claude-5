/**
 * Central site configuration.
 *
 * Everything a non-developer is likely to change lives here: contact details,
 * social profiles, navigation and the canonical URL. Edit this file rather than
 * hunting through components.
 */

export const site = {
  name: "Mushfan Digital Studio",
  shortName: "Mushfan",
  /** Used for canonical URLs, sitemap, robots and Open Graph. Change on launch. */
  url: "https://mushfandigitalstudio.com",
  tagline: "Creative digital solutions for ambitious businesses.",
  description:
    "Mushfan Digital Studio combines strategy, creative design, technology and digital marketing to help ambitious businesses grow. Digital marketing, web and app development, SEO, video, branding and AI automation.",
} as const;

export const contact = {
  email: "hello@mushfan.com",
  phone: "+91 8103751632",
  /** Digits only, for tel: links. Replace alongside `phone`. */
  phoneHref: "+918103751632",
  location: "India",
  /**
   * Region-level only. No street address is claimed here; add one only when
   * there is a real, verifiable premises to publish.
   */
  addressCountry: "IN",
  /** Areas the studio serves. Used for LocalBusiness / service-area schema. */
  serviceArea: ["India", "Worldwide (remote)"],
  hours: "Mon–Sat, 10:00–19:00 IST",
  /**
   * The reply window quoted under the form and on the contact page. This is a
   * promise the studio makes, not a measured statistic — set it to what can
   * genuinely be honoured. It lives here so the two places that quote it can
   * never drift apart.
   */
  responseWindow: "one business day",
} as const;

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

/** Replace the placeholder hrefs with the studio's real profile URLs. */
export const socials: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/", handle: "@mushfandigitalstudio" },
  { label: "Facebook", href: "https://facebook.com/", handle: "Mushfan Digital Studio" },
  { label: "LinkedIn", href: "https://linkedin.com/", handle: "Mushfan Digital Studio" },
  { label: "YouTube", href: "https://youtube.com/", handle: "Mushfan Digital Studio" },
];

export type NavItem = {
  label: string;
  href: string;
};

/**
 * The site menu, shared by the header, the mobile menu and the footer.
 * In-site hash links are written from the root (`/#services`) so they work
 * from any page.
 */
export const primaryNav: NavItem[] = [
  { label: "Services", href: "/#services" },
  { label: "Video & Creative", href: "/services/video-creative" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Footer service list. Each entry points at the matching /services/[slug]
 * page so the footer reaches every service the section on the homepage
 * presents. Slugs are kept in step with data/services.ts — if a service is
 * added, renamed or retired, update both lists in the same edit.
 */
export const footerServices: NavItem[] = [
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Video & Creative", href: "/services/video-creative" },
  { label: "Website & App Development", href: "/services/website-app-development" },
  { label: "AI & Automation", href: "/services/ai-automation" },
  { label: "SEO", href: "/services/seo" },
];

/** Options for the contact form's Service field. */
export const serviceOptions = [
  "Digital Marketing",
  "Social Media Advertising",
  "Video & Creative",
  "Website Development",
  "App Development",
  "SEO",
  "AI & Automation",
  "Branding & Graphic Design",
  "Social Media Management",
  "Not sure yet",
] as const;

/** Options for the contact form's Budget field. */
export const budgetOptions = [
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "₹5,00,000+",
  "Prefer to discuss",
] as const;
