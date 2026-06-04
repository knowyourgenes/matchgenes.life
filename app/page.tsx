import Link from "next/link";
import type { Metadata } from "next";
import { getHomeData } from "../sanity/fetch";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import SearchBox from "../components/SearchBox";
import Newsletter from "../components/Newsletter";
import { ArrowRight, ChevronRight, DiffIcon, Rings } from "../components/Icons";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const { content } = await getHomeData();
    return {
      title: `${content.brandName}${content.brandTld} · ${content.tagline}`,
      description: content.heroSubhead,
    };
  } catch {
    return { title: "the everyday biology of two people" };
  }
}

export default async function HomePage() {
  const { content, differences } = await getHomeData();

  // map browse-card slug -> emoji from the matching difference
  const emojiBySlug = new Map(differences.map((d) => [d.slug, d.emoji]));

  return (
    <>
      <SiteNav content={content} />

      <main>
        {/* HERO */}
        <section className="hero section">
          <div className="container hero__inner">
            {content.heroEyebrow ? (
              <span className="eyebrow">{content.heroEyebrow}</span>
            ) : null}
            <h1 className="hero__title">{content.heroHeadline}</h1>
            <p className="hero__sub">{content.heroSubhead}</p>

            <SearchBox
              differences={differences}
              placeholder={content.searchPlaceholder}
            />

            <div className="hero__cta-row">
              <Link
                href={content.heroPrimaryCtaHref || "/#browse"}
                className="btn btn--primary"
              >
                {content.heroPrimaryCtaLabel || "Find your moment"}
                <ArrowRight />
              </Link>
              <Link href="/questions" className="btn btn--ghost">
                {content.heroSecondaryLabel || "Quick answers"}
              </Link>
            </div>
          </div>
        </section>

        {/* BROWSE */}
        <section id="browse" className="block section">
          <div className="container">
            <span className="eyebrow">
              <Rings size={14} /> That&apos;s so us
            </span>
            <h2 className="section-title" style={{ marginTop: 10 }}>
              {content.browseTitle}
            </h2>
            <p className="section-intro">{content.browseIntro}</p>

            <div className="browse__grid">
              {(content.browseCards ?? []).map((c, i) => (
                <Link
                  key={c.label + i}
                  href={c.slug ? `/difference/${c.slug}` : "/#browse"}
                  className="browse-card"
                >
                  <span className="browse-card__emoji">
                    <DiffIcon emoji={emojiBySlug.get(c.slug ?? "")} />
                  </span>
                  <h3 className="browse-card__label">{c.label}</h3>
                  {c.recognise ? (
                    <p className="browse-card__recognise">{c.recognise}</p>
                  ) : null}
                  <span className="browse-card__more">
                    See why
                    <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* HOW TO READ + SCOPE */}
        <section id="how" className="how block section">
          <div className="container how__inner">
            <div>
              <span className="eyebrow">
                One of you / the other / the sweet spot
              </span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                {content.howTitle}
              </h2>
              <p className="how__body">{content.howBody}</p>
            </div>
            {content.scopeLine ? (
              <div className="scope">
                <span className="scope__mark">
                  <Rings size={20} />
                </span>
                <div>
                  <div className="scope__title">
                    Understanding, not matchmaking
                  </div>
                  <p className="scope__text">{content.scopeLine}</p>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* QUICK ANSWERS PREVIEW */}
        <section className="block section">
          <div className="container">
            <span className="eyebrow">Answered in one line</span>
            <h2 className="section-title" style={{ marginTop: 10 }}>
              {content.quickTitle}
            </h2>
            <p className="section-intro">{content.quickIntro}</p>

            <div className="qa-list">
              {(content.quickAnswers ?? []).slice(0, 4).map((qa, i) =>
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
              href="/questions"
              className="btn btn--primary"
              style={{ marginTop: 26 }}
            >
              See all quick answers
              <ArrowRight />
            </Link>
          </div>
        </section>

        <Newsletter content={content} />
      </main>

      <SiteFooter content={content} />
    </>
  );
}
