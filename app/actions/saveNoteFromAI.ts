"use server";

import { sanityClient } from "@/lib/sanity.client";
import { revalidatePath } from "next/cache";

export async function saveNoteFromAI(question: string, answer: string) {
    try {
        const title = question.slice(0, 60) + (question.length > 60 ? "..." : "");
        const slug = title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "") + "-" + Date.now();

        await sanityClient.create({
            _type: "note",
            title,
            slug: { _type: "slug", current: slug },
            content: answer,
            createdAt: new Date().toISOString(),
        });

        revalidatePath("/notes");
        return { success: true };
    } catch (error) {
        console.error("Failed to save note:", error);
        return { success: false, error: "Failed to save note" };
    }
}
