"use client";

import { useState } from "react";
import { generateBlog } from "../../actions/generateBlog";
import { Sparkles, Loader2, ArrowLeft, Type } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function GenerateBlogPage() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleGenerate() {
    if (!topic.trim()) return;
    setLoading(true);
    await generateBlog(topic);
    setLoading(false);
    router.push("/blog");
  }

  return (
    <main className="min-h-screen bg-stone-50 p-6 flex items-center justify-center">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-stone-200/50 border border-stone-100 overflow-hidden">
          {/* Header */}
          <div className="p-10 border-b border-stone-50 bg-stone-50/30">
            <Link
              href="/blog"
              className="inline-flex items-center text-stone-400 hover:text-stone-800 mb-8 text-sm transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Blog
            </Link>
            <div className="flex items-center gap-4">
              <div className="bg-orange-50 p-3 rounded-2xl">
                <Sparkles className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-stone-800">AI Writer</h1>
                <p className="text-stone-500 text-sm mt-0.5">Automated technical content generation</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 space-y-8">
            <div>
              <label htmlFor="topic" className="block text-sm font-bold text-stone-700 mb-3">
                What should I write about?
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Type className="h-5 w-5 text-stone-400 group-focus-within:text-orange-500 transition-colors" />
                </div>
                <input
                  id="topic"
                  type="text"
                  className="block w-full pl-11 pr-4 py-4 border border-stone-200 rounded-2xl bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-300 transition-all font-medium shadow-sm"
                  placeholder="e.g. 'Advanced State Management in React'"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !topic.trim()}
              className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-2xl shadow-lg shadow-orange-500/20 text-base font-bold text-white bg-stone-900 hover:bg-stone-800 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Generating Content...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2 text-orange-400" />
                  Generate Article
                </>
              )}
            </button>

            {loading && (
              <p className="text-center text-xs text-stone-400 animate-pulse font-medium">
                AI is researching and writing... this may take a moment.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
