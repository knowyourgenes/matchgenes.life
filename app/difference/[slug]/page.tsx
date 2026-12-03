import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getDifferenceBySlug,
  getDifferenceSlugs,
  getSiteContent,
} from "../../../sanity/fetch";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";
import DifferenceBody from "../../../components/DifferenceBody";
import { ArrowRight, DiffIcon } from "../../../components/Icons";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getDifferenceSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const diff = await getDifferenceBySlug(slug);
  if (!diff) return { title: "Difference not found" };
  return {
    title: diff.title,
    description: diff.oneLineAnswer,
    keywords: [
      diff.title,
      ...(diff.genes ?? []),
      "couple differences",
      "why is my partner",
      "biology of two people",
      "India",
    ],
    openGraph: {
      title: diff.title,
      description: diff.oneLineAnswer,
      type: "article",
    },
  };
}

export default async function DifferencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [diff, content] = await Promise.all([
    getDifferenceBySlug(slug),
    getSiteContent(),
  ]);
  if (!diff) notFound();

  // QAPage + FAQ structured data for answer engines.
  const detailText = [diff.oneLineAnswer, diff.detail]
    .filter(Boolean)
    .join(" ");
  const faqs = (diff.pairs ?? [])
    .filter((p) => p.moment)
    .map((p) => ({
      "@type": "Question",
      name: p.moment as string,
      acceptedAnswer: {
        "@type": "Answer",
        text: [p.oneOfYou, p.theOtherOfYou, p.sweetSpot]
          .filter(Boolean)
          .join(" "),
      },
    }));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "QAPage",
      mainEntity: {
        "@type": "Question",
        name: diff.title,
        acceptedAnswer: { "@type": "Answer", text: detailText },
      },
    },
    ...(faqs.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs,
          },
        ]
      : []),
  ];

  return (
    <>
      <SiteNav content={content} />

      <main>
        <section className="page-head section">
          <div className="container page-head__inner">
            <nav className="breadcrumb">
              <Link href="/">Home</Link>
              <span className="breadcrumb__sep">/</span>
              <Link href="/#browse">Differences</Link>
              <span className="breadcrumb__sep">/</span>
              <span>{diff.title}</span>
            </nav>
            {diff.number ? (
              <span className="page-head__num">
                THE DIFFERENCES · {diff.number}
              </span>
            ) : null}
            <h1 className="page-head__title">{diff.title}</h1>
            {diff.intro ? (
              <p className="page-head__intro">{diff.intro}</p>
            ) : null}
            {diff.genes && diff.genes.length > 0 ? (
              <div className="gene-chips">
                {diff.genes.map((g) => (
                  <span key={g} className="gene-chip">
                    {g}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <section className="section">
          <div className="container">
            <DifferenceBody difference={diff} />

            {diff.others && diff.others.length > 0 ? (
              <div className="others">
                <span className="others__label">
                  More that&apos;s-so-us moments
                </span>
                <div className="others__row">
                  {diff.others.map((o) => (
                    <Link
                      key={o.slug}
                      href={`/difference/${o.slug}`}
                      className="others__chip"
                    >
                      <span className="others__chip-emoji">
                        <DiffIcon emoji={o.emoji} />
                      </span>
                      <span className="others__chip-title">{o.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <Link
              href="/questions"
              className="btn btn--primary"
              style={{ margin: "40px 0 56px" }}
            >
              See all the quick answers
              <ArrowRight />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter content={content} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
