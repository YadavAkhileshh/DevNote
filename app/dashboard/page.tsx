import { sanityClient } from "@/lib/sanity.client";
import { BookOpen, Bot, Newspaper, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getStats() {
    const [notesCount, blogsCount, aiCount, recentActivity] = await Promise.all([
        sanityClient.fetch<number>('count(*[_type == "note"])'),
        sanityClient.fetch<number>('count(*[_type == "blog"])'),
        sanityClient.fetch<number>('count(*[_type == "aiChat"])'),
        sanityClient.fetch<any[]>(
            `*[_type in ["note", "blog"]] | order(_createdAt desc)[0...5] {
        _type,
        title,
        _createdAt,
        "slug": slug.current
      }`
        ),
    ]);

    return { notesCount, blogsCount, aiCount, recentActivity };
}

export default async function DashboardPage() {
    const { notesCount, blogsCount, aiCount, recentActivity } = await getStats();

    return (
        <main className="max-w-6xl mx-auto p-6">
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-stone-800 mb-2">Welcome Back</h1>
                <p className="text-stone-500">Here's an overview of your knowledge base.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <StatCard
                    title="Total Notes"
                    count={notesCount}
                    icon={<BookOpen className="w-5 h-5 text-blue-600" />}
                    bg="bg-blue-50"
                    border="border-blue-100"
                />
                <StatCard
                    title="Blog Posts"
                    count={blogsCount}
                    icon={<Newspaper className="w-5 h-5 text-orange-600" />}
                    bg="bg-orange-50"
                    border="border-orange-100"
                />
                <StatCard
                    title="AI Chats"
                    count={aiCount}
                    icon={<Bot className="w-5 h-5 text-purple-600" />}
                    bg="bg-purple-50"
                    border="border-purple-100"
                />
            </div>

            {/* Recent Activity */}
            <div className="glass-panel rounded-3xl p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-stone-800">Recent Activity</h2>
                    <span className="text-xs font-medium px-3 py-1 bg-stone-100 rounded-full text-stone-500">Last 5 updates</span>
                </div>

                <div className="space-y-4">
                    {recentActivity.length === 0 ? (
                        <div className="text-center py-10 text-stone-400 italic">No activity yet.</div>
                    ) : (
                        recentActivity.map((item: any, i: number) => (
                            <div
                                key={i}
                                className="group flex items-center justify-between p-4 rounded-2xl hover:bg-white border border-transparent hover:border-stone-100 hover:shadow-sm transition-all duration-200"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`p-2.5 rounded-xl ${item._type === 'note' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'}`}>
                                        {item._type === 'note' ? <BookOpen className="w-4 h-4" /> : <Newspaper className="w-4 h-4" />}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-stone-800 group-hover:text-blue-600 transition-colors">
                                            {item.title || "Untitled"}
                                        </h4>
                                        <span className="text-xs font-medium text-stone-400 uppercase tracking-wider">
                                            {item._type}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="hidden sm:flex items-center gap-1.5 text-xs text-stone-400">
                                        <Clock className="w-3.5 h-3.5" />
                                        {new Date(item._createdAt).toLocaleDateString()}
                                    </div>
                                    <Link
                                        href={item._type === 'note' ? `/notes/${item.slug}` : `/blog/${item.slug}`}
                                        className="p-2 rounded-full text-stone-300 hover:bg-stone-100 hover:text-stone-600 transition-colors"
                                    >
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </main>
    );
}

function StatCard({ title, count, icon, bg, border }: any) {
    return (
        <div className={`p-6 rounded-3xl border ${border} ${bg} flex flex-col justify-between shadow-sm`}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-stone-600">{title}</h3>
                <div className="bg-white p-2 rounded-xl shadow-sm">{icon}</div>
            </div>
            <p className="text-4xl font-bold text-stone-800">{count}</p>
        </div>
    );
}
