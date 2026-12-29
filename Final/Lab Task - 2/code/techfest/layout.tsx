import Link from "next/link";

const navLinks = [
  { href: "/techfest", label: "Home" },
  { href: "/techfest/events", label: "Events" },
  { href: "/techfest/register", label: "Register" },
];

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <nav className="sticky top-0 z-10 flex items-center justify-between bg-slate-900 px-4 py-4 text-white shadow-md sm:px-6">
        <Link href="/techfest" className="text-lg font-extrabold tracking-tight">
          AIUB <span className="text-sky-400">TechFest</span> 2026
        </Link>
        <ul className="flex items-center gap-1 text-sm font-medium sm:gap-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-md px-2.5 py-1.5 transition-colors hover:bg-slate-700 hover:text-sky-300 sm:px-3"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>

      <footer className="bg-slate-900 py-5 text-center text-xs text-slate-400">
        © 2026 American International University-Bangladesh · Tech Fest Portal
      </footer>
    </div>
  );
}
