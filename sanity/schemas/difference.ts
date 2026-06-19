import { defineType, defineField, defineArrayMember } from "sanity";

export const difference = defineType({
  name: "difference",
  title: "Difference",
  type: "document",
  groups: [
    { name: "head", title: "Identity" },
    { name: "body", title: "The two of you" },
    { name: "answer", title: "Answer & detail" },
  ],
  fields: [
    defineField({
      name: "number",
      title: "Number (01–05)",
      type: "string",
      group: "head",
    }),
    defineField({
      name: "title",
      type: "string",
      group: "head",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      group: "head",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "intro",
      title: "Intro tagline",
      type: "text",
      rows: 2,
      group: "head",
    }),
    defineField({
      name: "genes",
      title: "Genes mentioned",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      group: "head",
    }),
    defineField({
      name: "emoji",
      title: "Emoji / glyph key",
      type: "string",
      description: "icon key: clock, coffee, thermo, spice, stress, plate",
      group: "head",
    }),

    defineField({
      name: "pairs",
      title: "Comparison pairs (one, or two for thermostat+spice)",
      type: "array",
      group: "body",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "moment",
              title: "The two of you (the moment)",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "oneOfYou",
              title: "One of you",
              type: "text",
              rows: 4,
            }),
            defineField({
              name: "theOtherOfYou",
              title: "The other of you",
              type: "text",
              rows: 4,
            }),
            defineField({
              name: "sweetSpot",
              title: "The sweet spot",
              type: "text",
              rows: 4,
            }),
          ],
          preview: { select: { title: "moment" } },
        }),
      ],
    }),

    defineField({
      name: "oneLineAnswer",
      title: "The one-line answer (AEO sentence)",
      type: "text",
      rows: 3,
      group: "answer",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "detail",
      title: "The detail (closing paragraph)",
      type: "text",
      rows: 5,
      group: "answer",
    }),
    defineField({
      name: "order",
      type: "number",
      initialValue: 0,
      group: "answer",
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      group: "answer",
    }),
  ],
  orderings: [
    {
      title: "Order",
      name: "order",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "intro" } },
});
