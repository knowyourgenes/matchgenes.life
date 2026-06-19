// Shared generators for /llms.txt and /llms-full.txt (see https://llmstxt.org).
//
// buildLlmsTxt()      -> concise markdown index of the whole site.
// buildLlmsFullTxt()  -> same structure but with full answer bodies inlined.
//
// Both build absolute URLs from siteConfig.siteUrl and pull content from the
// existing Sanity-backed fetch layer.

import { siteConfig } from "./siteConfig";
import {
  getHomeData,
  getDifferenceSlugs,
  getDifferenceBySlug,
} from "../sanity/fetch";

// ---------- URL + text helpers ----------

/** Absolute URL from a site-root path. */
function abs(path: string): string {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}

/** Strip a trailing " | Brand" / " - Brand" / " · Brand" suffix off meta titles. */
export function cleanTitle(title: string): string {
  return title.replace(/\s+[|·\-–—]\s+[^|·\-–—]*$/, "").trim() || title.trim();
}

// ---------- Portable Text -> markdown ----------
// Generic serializer for Sanity Portable Text. Handles headings, lists,
// blockquotes and paragraphs with bold/italic marks; images and embeds are
// skipped. `headingOffset` demotes body headings so they nest under the
// article title (pass 2 to push h1->h3, h2->h4, ...).

type PTSpan = { _type?: string; text?: string; marks?: string[] };
type PTBlock = {
  _type?: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: PTSpan[];
};

function serializeSpans(children: PTSpan[] | undefined): string {
  if (!Array.isArray(children)) return "";
  return children
    .map((span) => {
      let text = span?.text ?? "";
      if (!text) return "";
      const marks = span.marks ?? [];
      if (marks.includes("strong")) text = `**${text}**`;
      if (marks.includes("em")) text = `*${text}*`;
      return text;
    })
    .join("");
}

export function portableTextToMarkdown(blocks: unknown, headingOffset = 0): string {
  if (!Array.isArray(blocks)) return "";
  const out: string[] = [];

  for (const block of blocks as PTBlock[]) {
    if (!block || block._type !== "block") continue; // skip images/embeds/etc.
    const text = serializeSpans(block.children).trim();
    if (!text) continue;

    const style = block.style ?? "normal";

    if (/^h[1-6]$/.test(style)) {
      const level = Math.min(6, parseInt(style.slice(1), 10) + headingOffset);
      out.push(`${"#".repeat(level)} ${text}`);
    } else if (style === "blockquote") {
      out.push(`> ${text}`);
    } else if (block.listItem === "bullet") {
      out.push(`- ${text}`);
    } else if (block.listItem === "number") {
      out.push(`1. ${text}`);
    } else {
      out.push(text);
    }
  }

  return out.join("\n\n");
}

// ---------- llms.txt (concise index) ----------

export async function buildLlmsTxt(): Promise<string> {
  const { content, differences } = await getHomeData();

  const summary =
    content.missionLine?.trim() || content.heroSubhead?.trim() || siteConfig.description;

  const lines: string[] = [];
  lines.push(`# ${siteConfig.siteName}`);
  lines.push("");
  lines.push(`> ${summary}`);
  lines.push("");

  lines.push("## Key Pages");
  lines.push(`- [Home](${abs("/")}): ${content.tagline || "The everyday biology of two people."}`);
  lines.push(
    `- [Quick answers](${abs("/questions")}): ${content.quickIntro?.trim() || "Top couple-biology questions, answered in one line."}`,
  );
  lines.push("");

  if (differences.length) {
    lines.push("## Differences");
    for (const d of differences) {
      lines.push(
        `- [${cleanTitle(d.title)}](${abs(`/difference/${d.slug}`)}): ${d.oneLineAnswer || d.intro || ""}`,
      );
    }
    lines.push("");
  }

  return lines.join("\n").trim() + "\n";
}

// ---------- llms-full.txt (full content inlined) ----------

export async function buildLlmsFullTxt(): Promise<string> {
  const { content, differences } = await getHomeData();

  const summary =
    content.missionLine?.trim() || content.heroSubhead?.trim() || siteConfig.description;

  const lines: string[] = [];
  lines.push(`# ${siteConfig.siteName}`);
  lines.push("");
  lines.push(`> ${summary}`);
  lines.push("");

  lines.push("## Key Pages");
  lines.push(`- [Home](${abs("/")})`);
  lines.push(`- [Quick answers](${abs("/questions")})`);
  lines.push("");

  // Quick answers (the /questions page content) inlined as Q&A.
  const quick = content.quickAnswers ?? [];
  if (quick.length) {
    lines.push("## Quick answers");
    lines.push(`URL: ${abs("/questions")}`);
    lines.push("");
    for (const qa of quick) {
      if (!qa.q) continue;
      lines.push(`### ${qa.q}`);
      if (qa.a) lines.push(qa.a);
      lines.push("");
    }
  }

  // Full difference bodies. Fetched by slug in parallel, kept in list order.
  const slugs = await getDifferenceSlugs();
  if (slugs.length) {
    lines.push("## Differences");
    lines.push("");
    const full = await Promise.all(slugs.map((slug) => getDifferenceBySlug(slug)));
    // Keep the homepage ordering (differences are ordered by `order`).
    const bySlug = new Map(full.filter(Boolean).map((d) => [d!.slug, d!]));
    const ordered = differences.length
      ? differences.map((d) => bySlug.get(d.slug)).filter(Boolean)
      : full.filter(Boolean);

    for (const item of ordered) {
      if (!item) continue;
      lines.push(`### ${cleanTitle(item.title)}`);
      lines.push(`URL: ${abs(`/difference/${item.slug}`)}`);
      if (item.genes && item.genes.length) {
        lines.push(`Genes: ${item.genes.join(", ")}`);
      }
      lines.push("");
      if (item.intro) {
        lines.push(item.intro);
        lines.push("");
      }
      if (item.oneLineAnswer) {
        lines.push(`The one-line answer: ${item.oneLineAnswer}`);
        lines.push("");
      }
      for (const p of item.pairs ?? []) {
        if (p.moment) {
          lines.push(`#### ${p.moment}`);
          lines.push("");
        }
        if (p.oneOfYou) {
          lines.push(`One of you: ${p.oneOfYou}`);
          lines.push("");
        }
        if (p.theOtherOfYou) {
          lines.push(`The other of you: ${p.theOtherOfYou}`);
          lines.push("");
        }
        if (p.sweetSpot) {
          lines.push(`The sweet spot: ${p.sweetSpot}`);
          lines.push("");
        }
      }
      if (item.detail) {
        lines.push(item.detail);
        lines.push("");
      }
    }
  }

  return lines.join("\n").trim() + "\n";
}
