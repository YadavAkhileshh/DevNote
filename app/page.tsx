import Link from "next/link";
import { BookOpen, Bot, Code, Newspaper } from "lucide-react";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-[80vh] px-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-xl shadow-orange-500/10 mb-2 rotate-3 hover:rotate-6 transition-transform">
            <Code className="w-8 h-8 text-orange-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight">
            Dev Notes Platform
          </h1>
          <p className="text-xl text-stone-500 font-medium max-w-lg mx-auto leading-relaxed">
            Your personal workspace for notes, an AI coding assistant, and technical blogging.
          </p>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            href="/notes"
            icon={<BookOpen className="w-6 h-6 text-blue-500" />}
            title="Notes"
            desc="Manage your daily dev notes"
            color="bg-blue-50 hover:bg-blue-100"
          />
          <FeatureCard
            href="/blog"
            icon={<Newspaper className="w-6 h-6 text-orange-500" />}
            title="Blog"
            desc="AI-powered technical writing"
            color="bg-orange-50 hover:bg-orange-100"
          />
          <FeatureCard
            href="/ai"
            icon={<Bot className="w-6 h-6 text-purple-500" />}
            title="AI Helper"
            desc="Ask coding questions"
            color="bg-purple-50 hover:bg-purple-100"
          />
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-sm text-stone-400 font-medium">
            Built with Next.js • Sanity • Groq
          </p>
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ href, icon, title, desc, color }: any) {
  return (
    <Link
      href={href}
      className={`block p-6 rounded-3xl border border-white/50 shadow-sm hover:shadow-md transition-all duration-300 group ${color}`}
    >
      <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="font-bold text-lg text-stone-800 mb-1">{title}</h3>
      <p className="text-sm text-stone-600 leading-snug">
        {desc}
      </p>
    </Link>
  );
}
