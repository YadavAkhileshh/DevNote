import { sanityClient } from "@/lib/sanity.client";
import { singleNoteQuery } from "@/lib/sanity.queries";
import { FileText, ArrowLeft, Calendar } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = await sanityClient.fetch(singleNoteQuery, {
    slug,
  });

  if (!note) return null;

  return (
    <main className="max-w-3xl mx-auto p-6 md:py-12">
      <Link
        href="/notes"
        className="inline-flex items-center gap-2 text-stone-400 hover:text-stone-800 transition-colors mb-8 font-medium text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Notes
      </Link>

      <article className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100">
        <header className="mb-10 pb-10 border-b border-stone-100">
          <div className="flex items-center gap-3 text-blue-600 mb-4 bg-blue-50 w-fit px-3 py-1 rounded-full text-sm font-medium">
            <FileText className="w-4 h-4" />
            <span>Note</span>
          </div>
          <h1 className="text-4xl font-bold text-stone-900 mb-4 leading-tight">{note.title}</h1>
          <div className="flex items-center text-stone-400 text-sm gap-2">
            <Calendar className="w-4 h-4" />
            Created on {new Date(note.createdAt).toLocaleDateString()}
          </div>
        </header>

        <div className="prose prose-stone prose-lg max-w-none prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-a:text-blue-600 hover:prose-a:text-blue-700 prose-pre:bg-stone-900 prose-pre:rounded-2xl prose-pre:shadow-lg prose-img:rounded-2xl">
          <ReactMarkdown>{note.content}</ReactMarkdown>
        </div>
      </article>
    </main>
  );
}
