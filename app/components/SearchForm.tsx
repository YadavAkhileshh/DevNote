"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition, Suspense } from "react";

function SearchInput() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [term, setTerm] = useState(searchParams.get("q") || "");
    const [isPending, startTransition] = useTransition();

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        if (term.trim()) {
            startTransition(() => {
                router.push(`/search?q=${encodeURIComponent(term)}`);
            });
        }
    }

    return (
        <form onSubmit={handleSearch} className="w-full max-w-2xl mx-auto mb-12">
            <div className="relative group">
                <input
                    type="text"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    placeholder="Search your knowledge base..."
                    className="w-full pl-14 pr-6 py-5 bg-white border border-stone-100 rounded-full shadow-lg shadow-stone-200/50 focus:ring-4 focus:ring-orange-100 focus:border-orange-200 text-stone-800 placeholder-stone-400 text-lg transition-all outline-none"
                />
                <div className="absolute left-5 top-1/2 -translate-y-1/2 bg-stone-50 p-1.5 rounded-full">
                    <Search className="text-stone-400 w-5 h-5" />
                </div>
                <button
                    type="submit"
                    className="absolute right-3 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-stone-900 text-white rounded-full text-sm font-medium hover:bg-stone-800 hover:scale-105 transition-all shadow-md"
                >
                    Search
                </button>
            </div>
        </form>
    );
}

export default function SearchForm() {
    return (
        <Suspense fallback={<div className="h-20 bg-stone-100 rounded-full animate-pulse max-w-2xl mx-auto" />}>
            <SearchInput />
        </Suspense>
    );
}
