import { sanityClient } from "@/lib/sanity.client";
import { singleBlogQuery } from "@/lib/sanity.queries";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, Calendar, User, Tag, Clock, Share2 } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await sanityClient.fetch(singleBlogQuery, {
    slug,
  });

  if (!blog) return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-stone-800 mb-4">Blog not found</h1>
        <Link href="/blog" className="text-orange-600 hover:underline">Return to Blog</Link>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-stone-50 pb-20">
      {/* Hero Header */}
      <div className="bg-white border-b border-stone-100 py-12 md:py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-stone-400 hover:text-stone-900 transition-colors mb-10 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Blog
          </Link>

          <div className="text-orange-500 text-sm font-bold uppercase tracking-wider mb-4">
            Editor's Post
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-stone-900 mb-8 leading-tight tracking-tight">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-8 text-stone-500 text-sm border-t border-stone-100 pt-8">
            {blog.publishedAt && (
              <div className="flex items-center gap-2.5">
                <div className="bg-stone-100 p-2 rounded-full">
                  <Calendar className="w-4 h-4 text-stone-600" />
                </div>
                <span className="font-medium text-stone-700">
                  {new Date(blog.publishedAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
            )}

            {/* Estimated Read Time Mock */}
            <div className="flex items-center gap-2.5">
              <div className="bg-stone-100 p-2 rounded-full">
                <Clock className="w-4 h-4 text-stone-600" />
              </div>
              <span className="font-medium text-stone-700">
                {Math.max(1, Math.ceil((blog.content?.split(' ').length || 0) / 200))} min read
              </span>
            </div>

            <button className="flex items-center gap-2.5 ml-auto text-stone-400 hover:text-orange-600 transition-colors">
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100">
          <div className="prose prose-stone prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h1:text-4xl prose-h2:text-3xl prose-p:text-stone-600 prose-p:leading-relaxed prose-a:text-orange-600 prose-a:font-semibold prose-a:no-underline hover:prose-a:underline prose-code:text-orange-600 prose-code:bg-orange-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-img:rounded-3xl prose-pre:bg-stone-900 prose-pre:text-stone-50 prose-pre:shadow-2xl prose-pre:rounded-2xl">
            <ReactMarkdown>{blog.content}</ReactMarkdown>
          </div>
        </div>
      </article>
    </main>
  );
}
