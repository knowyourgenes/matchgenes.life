import { getClient } from "./client";
import { isSanityConfigured } from "./env";
import {
  homepageQuery,
  differencesQuery,
  differenceSlugsQuery,
  differenceSitemapQuery,
  differenceBySlugQuery,
} from "./queries";

export type NavLink = { label: string; href: string };

export type BrowseCard = { label: string; recognise?: string; slug?: string };
export type QuickAnswer = { q: string; a: string; slug?: string };

export type DifferenceSitemapItem = {
  slug: string;
  publishedAt: string;
};

export type DifferenceCard = {
  slug: string;
  number?: string;
  title: string;
  intro?: string;
  genes?: string[];
  emoji?: string;
  oneLineAnswer: string;
  order?: number;
};

export type Pair = {
  moment?: string;
  oneOfYou?: string;
  theOtherOfYou?: string;
  sweetSpot?: string;
};

export type DifferenceFull = DifferenceCard & {
  detail?: string;
  pairs?: Pair[];
  others?: DifferenceCard[];
};

export type HomepageContent = {
  brandName: string;
  brandTld: string;
  tagline: string;
  navLinks: NavLink[];
  navCtaLabel?: string;
  navCtaHref?: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubhead: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaHref: string;
  heroSecondaryLabel: string;
  searchPlaceholder: string;
  browseTitle: string;
  browseIntro: string;
  browseCards: BrowseCard[];
  howTitle: string;
  howBody: string;
  scopeLine: string;
  quickTitle: string;
  quickIntro: string;
  quickAnswers: QuickAnswer[];
  newsletterTitle: string;
  newsletterBody: string;
  newsletterPlaceholder: string;
  newsletterCta: string;
  missionLine: string;
  footerLinks: NavLink[];
  footerCopy: string;
};

export type HomeData = {
  content: HomepageContent;
  differences: DifferenceCard[];
};

function ensureClient() {
  const client = getClient();
  if (!isSanityConfigured || !client) {
    throw new Error(
      "Sanity is not configured. Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET in .env, then run `pnpm seed`.",
    );
  }
  return client;
}

export async function getHomeData(): Promise<HomeData> {
  const client = ensureClient();
  const [content, differences] = await Promise.all([
    client.fetch<HomepageContent | null>(homepageQuery),
    client.fetch<DifferenceCard[]>(differencesQuery),
  ]);
  if (!content)
    throw new Error("No homepage document found in Sanity. Run `pnpm seed`.");
  return { content, differences: differences ?? [] };
}

export async function getSiteContent(): Promise<HomepageContent> {
  const client = ensureClient();
  const content = await client.fetch<HomepageContent | null>(homepageQuery);
  if (!content) throw new Error("No homepage document found. Run `pnpm seed`.");
  return content;
}

export async function getAllDifferences(): Promise<DifferenceCard[]> {
  const client = ensureClient();
  return (await client.fetch<DifferenceCard[]>(differencesQuery)) ?? [];
}

export async function getDifferenceSlugs(): Promise<string[]> {
  const client = getClient();
  if (!isSanityConfigured || !client) return [];
  return (await client.fetch<string[]>(differenceSlugsQuery)) ?? [];
}

export async function getDifferenceSitemapItems(): Promise<
  DifferenceSitemapItem[]
> {
  const client = getClient();
  if (!isSanityConfigured || !client) return [];
  return (
    (await client.fetch<DifferenceSitemapItem[]>(differenceSitemapQuery)) ?? []
  );
}

export async function getDifferenceBySlug(
  slug: string,
): Promise<DifferenceFull | null> {
  const client = ensureClient();
  return await client.fetch<DifferenceFull | null>(differenceBySlugQuery, {
    slug,
  });
}
