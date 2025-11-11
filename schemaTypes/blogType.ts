import { defineField, defineType } from "sanity";

export const blogType = defineType({
  name: "blog",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      rows: 3,
      description: "A brief summary of the blog post.",
    }),
    defineField({
        name: "content",
        title: "Content",
        type: "array",
        of: [{ type: "block" }],
        validation: (rule) => rule.required(),
    }),
    defineField({
        name: "mainImage",
        title: "Main Image",
        type: "image",
        options: { hotspot: true },
      }),
    defineField({
        name: "publishedAt",
        title: "Published At",
        type: "datetime",
        options: {
          dateFormat: "DD-MM-YYYY",
          timeFormat: "HH:mm",
        },
        validation: (rule) => rule.required(),
    }),

  ],
});
