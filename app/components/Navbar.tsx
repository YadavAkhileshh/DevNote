import Link from "next/link";
import { BookOpen, Bot, Code, LayoutDashboard, Newspaper, Search } from "lucide-react";

export default function Navbar() {
    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
            <nav className="glass-panel rounded-full px-6 py-3 flex items-center justify-between gap-8 max-w-4xl w-full shadow-lg/5 transition-all hover:shadow-xl/10">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-orange-500 p-1.5 rounded-full text-white shadow-sm group-hover:bg-orange-600 transition-colors">
                        <Code className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-stone-800 tracking-tight hidden sm:block">
                        DevNotes
                    </span>
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-1 bg-stone-100/50 p-1 rounded-full border border-stone-200/50">
                    <NavLink href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />}>
                        Dashboard
                    </NavLink>
                    <NavLink href="/notes" icon={<BookOpen className="w-4 h-4" />}>
                        Notes
                    </NavLink>
                    <NavLink href="/blog" icon={<Newspaper className="w-4 h-4" />}>
                        Blog
                    </NavLink>
                    <NavLink href="/ai" icon={<Bot className="w-4 h-4" />}>
                        AI Helper
                    </NavLink>
                </div>

                {/* Search */}
                <Link
                    href="/search"
                    className="p-2.5 rounded-full bg-stone-100 text-stone-600 hover:bg-orange-100 hover:text-orange-600 transition-colors"
                    aria-label="Search"
                >
                    <Search className="w-5 h-5" />
                </Link>

            </nav>
        </div>
    );
}

function NavLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-stone-600 hover:bg-white hover:text-stone-900 hover:shadow-sm transition-all duration-200"
        >
            {icon}
            <span>{children}</span>
        </Link>
    );
}
