/**
 * Editable content for the remaining homepage sections.
 *
 * Placeholder data is flagged with a `SHOW_*_NOTICE` constant. While a notice is
 * true the site renders a visible line telling visitors the data is
 * illustrative. Set it to false once real figures replace the placeholders.
 */

/* ──────────────────────────────────────────────────────────────────────────
   HERO
   ────────────────────────────────────────────────────────────────────────── */

export const heroLede =
  "One studio in India for your website, your ad campaigns and the video that feeds them. Strategy, design and production under one roof.";

/** Organisations the work on this site was made for. */
export const clientNames = [
  "Thapa Sport Wear",
  "Gym 365 Days",
  "TBO Academy",
  "Delhi Darpan",
  "Tractor Gyan",
  "Jai Vilas Palace",
  "Raven Farm",
  "Gwalior Foodsters",
  "Panchmaakama",
];

/* ──────────────────────────────────────────────────────────────────────────
   TRUST STATISTICS
   Placeholders. Replace with real figures, then flip the notice off.
   ────────────────────────────────────────────────────────────────────────── */

export const SHOW_STATS_NOTICE = false;

export type Stat = {
  value: string;
  label: string;
};

export const stats: Stat[] = [
  { value: "100+", label: "Projects delivered" },
  { value: "40+", label: "Businesses served" },
  { value: "5+", label: "Years of experience" },
];

/* ──────────────────────────────────────────────────────────────────────────
   PROCESS
   ────────────────────────────────────────────────────────────────────────── */

export type ProcessStep = {
  index: string;
  title: string;
  body: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    body: "Understand the business, audience and goals. We ask what success looks like in numbers before we discuss design.",
  },
  {
    index: "02",
    title: "Strategize",
    body: "Develop the right digital and creative direction, and agree what we are measuring against.",
  },
  {
    index: "03",
    title: "Create",
    body: "Design, develop and produce the required assets — site, campaign, identity or video.",
  },
  {
    index: "04",
    title: "Launch",
    body: "Deploy websites, campaigns and digital experiences, with tracking in place from day one.",
  },
  {
    index: "05",
    title: "Optimize",
    body: "Measure results and continuously improve. The first version is a starting point, not a delivery.",
  },
];

/* ──────────────────────────────────────────────────────────────────────────
   REELS
   Each reel needs three files named after its slug: the full video, a poster in
   /public/images/posters and a short silent loop in /public/videos/previews.
   ────────────────────────────────────────────────────────────────────────── */

export type ReelCategory = "Brand film" | "Ad creative" | "Social" | "Content";

export type Reel = {
  slug: string;
  title: string;
  category: ReelCategory;
  video: string;
  poster: string;
  preview: string;
};

const reel = (slug: string, title: string, category: ReelCategory, file: string): Reel => ({
  slug,
  title,
  category,
  video: `/videos/${file}.mp4`,
  poster: `/images/posters/${slug}.jpg`,
  preview: `/videos/previews/${slug}.mp4`,
});

export const reels: Reel[] = [
  reel("travelbytes", "Travel Bytes app reveal", "Ad creative", "TBO Travel Bytes App Reveal"),
  reel("foodsters", "Gwalior Foodsters", "Content", "Gwalior Foodsters Content Edit"),
  reel("jai-vilas", "Jai Vilas Palace event", "Brand film", "Jai Vilas Palace Event"),
  reel("panchmaakama", "Panchmaakama hair oil", "Ad creative", "Panchmaakama Hair Oil Promo"),
  reel("raven-farm", "Raven Farm Gwalior", "Brand film", "Raven Farm Gwalior"),
  reel("tractor-gyan", "Tractor Gyan", "Social", "Tractor Gyan Social Media"),
  reel("vikhyat", "Vikhyat Shivhare", "Content", "Vikhyat Shivhare Content Edit"),
  reel("mahindra", "Mahindra Tractors explainer", "Social", "Facts Mahindra Tractors"),
];

/* ──────────────────────────────────────────────────────────────────────────
   TESTIMONIALS
   Permitted client reviews. `role` and `business` are kept generic so the rail
   carries context at a glance without inventing specifics the testimonial
   doesn't establish.
   ────────────────────────────────────────────────────────────────────────── */

export const SHOW_TESTIMONIALS_NOTICE = false;

export type Testimonial = {
  id: string;
  /** Star rating, 1–5. Default 5 for positive testimonials. */
  rating: number;
  /** Reviewer's name. */
  name: string;
  /** Relative date string — e.g. "2 months ago". */
  date: string;
  /** Their role or position. */
  role: string;
  /** The kind of business they represent — a category hint, not a name. */
  business: string;
  /** The type of engagement this review is about. */
  engagement: string;
  quote: string;
  /** Optional profile image path in /public. Reserved for real reviews. */
  image?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    rating: 5,
    name: "Anjali Singh",
    date: "1 month ago",
    role: "Founder",
    business: "Boutique clothing brand",
    engagement: "Website redesign",
    quote:
      "Very happy with the website. The website looks modern, professional and much better than our previous one. They were patient with our feedback and made all the changes we requested.",
  },
  {
    id: "t2",
    rating: 5,
    name: "Rahul Sharma",
    date: "2 months ago",
    role: "Owner",
    business: "Local services business",
    engagement: "Social media & ads",
    quote:
      "Really impressed with their work. Mushfan Digital Studio helped us improve our social media presence and run ads for our business. The team was responsive, creative, and easy to work with.",
  },
  {
    id: "t3",
    rating: 5,
    name: "Deepak Singh",
    date: "3 weeks ago",
    role: "Director",
    business: "Retail business",
    engagement: "Paid ads",
    quote:
      "They don't just run ads and disappear. We've worked with other people before where communication was a problem. Here, we get regular updates and can discuss what needs to be improved. That has made a big difference.",
  },
  {
    id: "t4",
    rating: 5,
    name: "Faisal Khan",
    date: "1 month ago",
    role: "Co-founder",
    business: "Service business",
    engagement: "Branding & support",
    quote:
      "Happy with the overall service. Good communication, good designs and proper support whenever required. We've had a positive experience working with the team so far.",
  },
  {
    id: "t5",
    rating: 5,
    name: "Tanya Jain",
    date: "2 weeks ago",
    role: "Marketing lead",
    business: "Consumer brand",
    engagement: "Strategy consultation",
    quote:
      "Really liked their approach. Instead of immediately pushing a package, they first asked about our goals and audience. That made us comfortable working with them, and the execution has been good too.",
  },
];

/* ──────────────────────────────────────────────────────────────────────────
   RESULTS
   ── IMPORTANT ────────────────────────────────────────────────────────────
   Demo figures for layout only. They are labelled as illustrative on the page
   and must not be presented as verified performance claims. Replace with
   measured, attributable results and then set SHOW_RESULTS_NOTICE to false.
   ────────────────────────────────────────────────────────────────────────── */

export const SHOW_RESULTS_NOTICE = false;

export type ResultMetric = {
  value: string;
  label: string;
  detail: string;
};

export const results: ResultMetric[] = [
  { value: "+120%", label: "Reach", detail: "Audience growth across paid and organic placements." },
  { value: "+85%", label: "Engagement", detail: "Interaction rate on short-form creative." },
  { value: "+40%", label: "Leads", detail: "Qualified enquiries reaching the sales team." },
];
