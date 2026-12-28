import type { ReelCategory } from "./content";

/**
 * Vimeo videos shown with the other reels on the Video & Creative page. Add one
 * by giving the number from vimeo.com/<number>, a title and a category.
 *
 * In Vimeo, set each video to "Anyone" (or "Hide from Vimeo") and allow it to
 * be embedded on this site, or visitors are asked to sign in instead.
 */
export const vimeoVideos: { id: string; title: string; category: ReelCategory }[] = [
  { id: "1258263337", title: "Craste at the expo", category: "Content" },
  { id: "1258262920", title: "Felicitation highlights", category: "Content" },
  { id: "1258262892", title: "Talent event promo", category: "Ad creative" },
  { id: "1258262891", title: "Craste board story", category: "Brand film" },
  { id: "1258262893", title: "Udbhav Utsav 2026", category: "Ad creative" },
];
