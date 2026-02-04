import { sanityClient } from "@/lib/sanity.client";
import SearchForm from "../components/SearchForm";
import Link from "next/link";
import { BookOpen, Bot, Newspaper, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

type SearchPageProps = {
    searchParams: Promise<{ q?: string }>;
};

async function performSearch(query: string) {
    if (!query) return [];

    const groqQuery = `*[
    _type in ["note", "blog", "aiChat"] &&
    (
      title match $query + "*" ||
      content match $query + "*" ||
      question match $query + "*" ||
      answer match $query + "*"
    )
  ] {
    _type,
    _id,
    title,
    question,
    "slug": slug.current,
    _createdAt,
    "snippet": select(
      defined(content) => pt::text(content)[0...150],
      defined(answer) => answer[0...150],
      ""
    )
  } | order(_createdAt desc)`;

    // @ts-expect-error - Query params type mismatch
    return await sanityClient.fetch(groqQuery, { query });
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const resolvedSearchParams = await searchParams;
    const q = resolvedSearchParams.q || "";
    const results = await performSearch(q);

    return (
        <main className="max-w-4xl mx-auto p-6 md:py-12 min-h-[85vh]">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-stone-800 mb-3">Knowledge Search</h1>
                <p className="text-stone-500">Find insights across your workspace</p>
            </div>

            <SearchForm />

            {q && (
                <div className="space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-lg font-semibold text-stone-700">
                            Results for <span className="text-stone-900">"{q}"</span>
                        </h2>
                        <span className="text-sm px-3 py-1 bg-white rounded-full border border-stone-200 text-stone-500 shadow-sm">
                            {results.length} found
                        </span>
                    </div>

                    <div className="space-y-4">
                        {results.length === 0 ? (
                            <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-stone-200">
                                <p className="text-stone-400 text-lg">No results found matching your query.</p>
                            </div>
                        ) : (
                            results.map((result: any) => (
                                <Link
                                    key={result._id}
                                    href={
                                        result._type === "note"
                                            ? `/notes/${result.slug}`
                                            : result._type === "blog"
                                                ? `/blog/${result.slug}`
                                                : "/ai"
                                    }
                                    className="group block p-6 bg-white border border-stone-100 rounded-3xl shadow-sm hover:shadow-lg hover:border-blue-100 transition-all duration-300"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`p-3 rounded-2xl flex-shrink-0 transition-colors ${result._type === 'note' ? 'bg-blue-50 text-blue-500 group-hover:bg-blue-100' :
                                                result._type === 'blog' ? 'bg-orange-50 text-orange-500 group-hover:bg-orange-100' :
                                                    'bg-purple-50 text-purple-500 group-hover:bg-purple-100'
                                            }`}>
                                            {result._type === 'note' && <BookOpen className="w-5 h-5" />}
                                            {result._type === 'blog' && <Newspaper className="w-5 h-5" />}
                                            {result._type === 'aiChat' && <Bot className="w-5 h-5" />}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between gap-4 mb-2">
                                                <h3 className="text-lg font-bold text-stone-800 group-hover:text-blue-600 transition-colors truncate">
                                                    {result.title || result.question || "Untitled"}
                                                </h3>
                                                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <ArrowUpRight className="w-4 h-4 text-stone-400" />
                                                </div>
                                            </div>

                                            {result.snippet && (
                                                <p className="text-stone-500 text-sm line-clamp-2 leading-relaxed mb-3">
                                                    {result.snippet}...
                                                </p>
                                            )}

                                            <div className="flex items-center gap-3">
                                                <span className={`text-xs font-medium px-2 py-0.5 rounded ${result._type === 'note' ? 'bg-blue-50 text-blue-600' :
                                                        result._type === 'blog' ? 'bg-orange-50 text-orange-600' :
                                                            'bg-purple-50 text-purple-600'
                                                    }`}>
                                                    {result._type}
                                                </span>
                                                <span className="text-xs text-stone-400">
                                                    {new Date(result._createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            )}
        </main>
    );
}
