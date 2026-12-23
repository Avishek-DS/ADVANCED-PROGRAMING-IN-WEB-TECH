import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "AIUB Tech Fest 2026" };

const links = [
  { label: "Home", href: "/techfest" },
  { label: "Events", href: "/techfest/events" },
  { label: "Register", href: "/techfest/register" },
];

export default function TechFestLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-900 text-white">
        <div className="fest-header">
          <Link href="/techfest" className="text-sm font-bold tracking-tight sm:text-base">
            AIUB Tech Fest
          </Link>
          <nav aria-label="Tech Fest" className="flex flex-wrap gap-1 text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="fest-nav-link"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-9">{children}</main>
    </div>
  );
}
