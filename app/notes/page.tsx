import { sanityClient } from "@/lib/sanity.client";
import { allNotesQuery } from "@/lib/sanity.queries";
import { BookOpen, FileText, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default async function NotesPage() {
  const notes = await sanityClient.fetch(allNotesQuery);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-10 pl-2">
        <div className="bg-blue-100 p-3 rounded-2xl">
          <BookOpen className="w-8 h-8 text-blue-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-stone-800">My Notes</h1>
          <p className="text-stone-500">A collection of your technical knowledge.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notes.length > 0 ? (
          notes.map((note: any) => (
            <Link
              key={note.slug.current}
              href={`/notes/${note.slug.current}`}
              className="group bg-white p-6 rounded-3xl border border-stone-100 shadow-sm hover:shadow-lg hover:border-blue-100 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity -translate-y-2 group-hover:translate-y-0 duration-300">
                <ArrowUpRight className="w-5 h-5 text-blue-500" />
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1">
                  <FileText className="w-5 h-5 text-stone-300 group-hover:text-blue-500 transition-colors" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-stone-800 group-hover:text-blue-700 transition-colors mb-2">
                    {note.title}
                  </h2>
                  <p className="text-stone-400 text-sm">
                    {new Date(note.createdAt).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full h-64 flex flex-col items-center justify-center bg-stone-50 rounded-3xl border border-dashed border-stone-200">
            <FileText className="w-12 h-12 text-stone-300 mb-4" />
            <p className="text-stone-500 font-medium">No notes created yet.</p>
          </div>
        )}
      </div>
    </main>
  );
}
