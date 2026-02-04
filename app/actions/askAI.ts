"use server";

import { groq } from "@/lib/groq";
import { sanityClient } from "@/lib/sanity.client";

export async function askAI(question: string) {
  // 1. Call Groq 
  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [{ role: "user", content: question }],
  });

  const answer = completion.choices[0].message.content || "Sorry, I couldn't generate an answer at this time.";

  // 2. Save to Sanity
  await sanityClient.create({
    _type: "aiChat",
    question,
    answer,
  });

  return answer;
}
