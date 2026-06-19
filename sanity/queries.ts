import { groq } from "next-sanity";

const diffCard = `{
  "slug": slug.current,
  number,
  title,
  intro,
  genes,
  emoji,
  oneLineAnswer,
  order
}`;

export const homepageQuery = groq`*[_type == "homepage"] | order(_updatedAt desc)[0] {
  brandName, brandTld, tagline,
  navLinks[]{ label, href },
  navCtaLabel, navCtaHref,
  heroEyebrow, heroHeadline, heroSubhead,
  heroPrimaryCtaLabel, heroPrimaryCtaHref, heroSecondaryLabel, searchPlaceholder,
  browseTitle, browseIntro,
  browseCards[]{ label, recognise, slug },
  howTitle, howBody, scopeLine,
  quickTitle, quickIntro,
  quickAnswers[]{ q, a, slug },
  newsletterTitle, newsletterBody, newsletterPlaceholder, newsletterCta,
  missionLine,
  footerLinks[]{ label, href },
  footerCopy
}`;

export const differencesQuery = groq`*[_type == "difference"] | order(order asc) ${diffCard}`;

export const differenceSlugsQuery = groq`*[_type == "difference" && defined(slug.current)][].slug.current`;

export const differenceSitemapQuery = groq`*[_type == "difference" && defined(slug.current)]{
  "slug": slug.current,
  "publishedAt": coalesce(publishedAt, _updatedAt)
}`;

export const differenceBySlugQuery = groq`*[_type == "difference" && slug.current == $slug][0] {
  "slug": slug.current,
  number, title, intro, genes, emoji, oneLineAnswer, detail, order,
  pairs[]{ moment, oneOfYou, theOtherOfYou, sweetSpot },
  "others": *[_type == "difference" && slug.current != ^.slug.current] | order(order asc) ${diffCard}
}`;
