// Canonical site identity. Reused by sitemap, robots, and the llms.txt routes
// so the production URL/name live in exactly one place.
export const siteConfig = {
  siteUrl: "https://matchgenes.life",
  siteName: "matchgenes.life",
  description:
    "A light, friendly look at why you and your partner are wired so differently - " +
    "the sleep schedules, the coffee, the spice tolerance, the way the same week hits " +
    "you both in opposite ways. Real biology behind the small things couples tease each " +
    "other about.",
} as const;
