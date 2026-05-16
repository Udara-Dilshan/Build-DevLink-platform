"use client";

import Link from "next/link";
import { Code2, Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/developers", label: "Developers" },
  { href: "/create-profile", label: "Create Profile" }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3 text-xl font-semibold text-white">
          <span className="shine flex h-10 w-10 items-center justify-center rounded-lg border border-teal-400/30 bg-zinc-950 shadow-lg shadow-teal-950/40 transition group-hover:-translate-y-0.5">
            <Code2 className="h-5 w-5 text-teal-300" />
          </span>
          DevLink
        </Link>

        <div className="hidden items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-900/90 p-1 shadow-2xl shadow-black/30 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                pathname === link.href
                  ? "bg-teal-300 text-zinc-950 shadow-lg shadow-teal-950/30"
                  : "text-zinc-200 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/developers"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/create-profile"
            className="shine inline-flex items-center gap-2 rounded-lg bg-teal-300 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-lg shadow-teal-950/30 transition hover:-translate-y-0.5 hover:bg-teal-200"
          >
            <Sparkles className="h-4 w-4" />
            Sign Up
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle mobile menu"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200 transition hover:border-zinc-600 md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen ? (
        <div className="fade-up border-t border-zinc-800 bg-zinc-950 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                href="/developers"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-zinc-800 px-4 py-2 text-center text-sm font-semibold text-zinc-200"
              >
                Login
              </Link>
              <Link
                href="/create-profile"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-teal-300 px-4 py-2 text-center text-sm font-semibold text-zinc-950"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
