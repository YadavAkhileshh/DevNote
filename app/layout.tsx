import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Dev Notes",
  description: "Simple full stack app using Next.js and Sanity",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="bg-stone-50 min-h-screen pt-24 selection:bg-orange-100 selection:text-orange-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
