import { defineType, defineField } from "sanity";

export const aiChat = defineType({
  name: "aiChat",
  title: "AI Chat",
  type: "document",
  fields: [
    defineField({
      name: "question",
      type: "string",
    }),
    defineField({
      name: "answer",
      type: "text",
    }),
    defineField({
      name: "createdAt",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
});
