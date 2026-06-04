import { defineType, defineField, defineArrayMember } from "sanity";

const linkArray = defineField({
  name: "navLinks",
  title: "Links",
  type: "array",
  of: [
    defineArrayMember({
      type: "object",
      fields: [
        defineField({ name: "label", type: "string" }),
        defineField({ name: "href", type: "string" }),
      ],
      preview: { select: { title: "label", subtitle: "href" } },
    }),
  ],
});

export const homepage = defineType({
  name: "homepage",
  title: "Homepage & Site",
  type: "document",
  groups: [
    { name: "brand", title: "Brand & Nav" },
    { name: "hero", title: "Hero" },
    { name: "browse", title: "Browse block" },
    { name: "how", title: "How to read" },
    { name: "quick", title: "Quick answers" },
    { name: "newsletter", title: "Newsletter" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    defineField({
      name: "brandName",
      type: "string",
      group: "brand",
      initialValue: "matchgenes",
    }),
    defineField({
      name: "brandTld",
      type: "string",
      group: "brand",
      initialValue: ".life",
    }),
    defineField({ name: "tagline", type: "string", group: "brand" }),
    { ...linkArray, group: "brand" },
    defineField({ name: "navCtaLabel", type: "string", group: "brand" }),
    defineField({ name: "navCtaHref", type: "string", group: "brand" }),

    defineField({ name: "heroEyebrow", type: "string", group: "hero" }),
    defineField({ name: "heroHeadline", type: "string", group: "hero" }),
    defineField({ name: "heroSubhead", type: "text", rows: 4, group: "hero" }),
    defineField({ name: "heroPrimaryCtaLabel", type: "string", group: "hero" }),
    defineField({ name: "heroPrimaryCtaHref", type: "string", group: "hero" }),
    defineField({ name: "heroSecondaryLabel", type: "string", group: "hero" }),
    defineField({ name: "searchPlaceholder", type: "string", group: "hero" }),

    defineField({ name: "browseTitle", type: "string", group: "browse" }),
    defineField({
      name: "browseIntro",
      type: "text",
      rows: 2,
      group: "browse",
    }),
    defineField({
      name: "browseCards",
      title: "Browse cards (the classic differences)",
      type: "array",
      group: "browse",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "The classic difference",
              type: "string",
            }),
            defineField({
              name: "recognise",
              title: "You'll recognise it if…",
              type: "string",
            }),
            defineField({
              name: "slug",
              title: "Links to difference slug",
              type: "string",
            }),
          ],
          preview: { select: { title: "label", subtitle: "recognise" } },
        }),
      ],
    }),

    defineField({ name: "howTitle", type: "string", group: "how" }),
    defineField({ name: "howBody", type: "text", rows: 5, group: "how" }),
    defineField({
      name: "scopeLine",
      title: "Scope guardrail (load-bearing — keep it)",
      type: "text",
      rows: 3,
      group: "how",
    }),

    defineField({ name: "quickTitle", type: "string", group: "quick" }),
    defineField({ name: "quickIntro", type: "text", rows: 3, group: "quick" }),
    defineField({
      name: "quickAnswers",
      title: "Quick answers (one-line Q&A)",
      type: "array",
      group: "quick",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "q", title: "Question", type: "string" }),
            defineField({
              name: "a",
              title: "One-line answer",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "slug",
              title: "Links to difference slug (optional)",
              type: "string",
            }),
          ],
          preview: { select: { title: "q", subtitle: "a" } },
        }),
      ],
    }),

    defineField({
      name: "newsletterTitle",
      type: "string",
      group: "newsletter",
    }),
    defineField({
      name: "newsletterBody",
      type: "text",
      rows: 3,
      group: "newsletter",
    }),
    defineField({
      name: "newsletterPlaceholder",
      type: "string",
      group: "newsletter",
    }),
    defineField({ name: "newsletterCta", type: "string", group: "newsletter" }),

    defineField({
      name: "missionLine",
      type: "text",
      rows: 3,
      group: "footer",
    }),
    {
      ...linkArray,
      name: "footerLinks",
      title: "Footer links",
      group: "footer",
    },
    defineField({ name: "footerCopy", type: "string", group: "footer" }),
  ],
  preview: { prepare: () => ({ title: "Homepage & Site" }) },
});
