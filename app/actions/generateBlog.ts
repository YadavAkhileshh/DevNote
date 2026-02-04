"use server";

import { groq } from "@/lib/groq";
import { sanityClient } from "@/lib/sanity.client";

export async function generateBlog(topic: string) {
  const prompt = `
Write a detailed developer blog on the topic:
"${topic}"

Include:
- Clear explanation
- Code-friendly language
- Practical insights
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [{ role: "user", content: prompt }],
  });

  const content = completion.choices[0].message.content || "";

  await sanityClient.create({
    _type: "blog",
    title: topic,
    excerpt: content.slice(0, 150) + "...",
    content,
  });

  return "Blog created successfully";
}
