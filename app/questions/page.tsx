import Link from "next/link";
import type { Metadata } from "next";
import { getSiteContent } from "../../sanity/fetch";
import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";
import { ChevronRight, ArrowRight } from "../../components/Icons";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const content = await getSiteContent();
    return {
      title: content.quickTitle || "Top questions, answered in one line",
      description: content.quickIntro,
      keywords: [
        "why is my partner a night owl",
        "why does coffee not affect my partner",
        "couple biology questions",
        "are we compatible genetics",
        "India",
      ],
    };
  } catch {
    return { title: "Top questions, answered in one line" };
  }
}

export default async function QuestionsPage() {
  const content = await getSiteContent();
  const quick = content.quickAnswers ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: quick.map((qa) => ({
      "@type": "Question",
      name: qa.q,
      acceptedAnswer: { "@type": "Answer", text: qa.a },
    })),
  };

  return (
    <>
      <SiteNav content={content} />

      <main>
        <section className="page-head section">
          <div className="container page-head__inner">
            <nav className="breadcrumb">
              <Link href="/">Home</Link>
              <span className="breadcrumb__sep">/</span>
              <span>Quick answers</span>
            </nav>
            <h1 className="page-head__title">{content.quickTitle}</h1>
            {content.quickIntro ? (
              <p className="page-head__intro">{content.quickIntro}</p>
            ) : null}
          </div>
        </section>

        <section className="block section">
          <div className="container">
            <div className="qa-list" style={{ maxWidth: 880 }}>
              {quick.map((qa, i) =>
                qa.slug ? (
                  <Link
                    key={i}
                    href={`/difference/${qa.slug}`}
                    className="qa-item qa-item--link"
                  >
                    <div className="qa-item__q">
                      {qa.q}
                      <ChevronRight size={18} />
                    </div>
                    <p className="qa-item__a">{qa.a}</p>
                  </Link>
                ) : (
                  <div key={i} className="qa-item">
                    <div className="qa-item__q">{qa.q}</div>
                    <p className="qa-item__a">{qa.a}</p>
                  </div>
                ),
              )}
            </div>

            <Link
              href="/#browse"
              className="btn btn--ghost"
              style={{ marginTop: 36 }}
            >
              Browse the full differences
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
