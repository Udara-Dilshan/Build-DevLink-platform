import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  Github,
  Layers3,
  Search,
  UsersRound,
  Zap
} from "lucide-react";

import { DeveloperCard } from "@/components/developer-card";
import { getFeaturedDevelopers } from "@/lib/users";

const stats = [
  { label: "Developers", value: "3+" },
  { label: "Core stack", value: "Next 16" },
  { label: "Database", value: "Neon" }
];

const platformHighlights = [
  {
    icon: Search,
    title: "Skill-first discovery",
    text: "Search names, usernames, and technologies with database-backed filtering."
  },
  {
    icon: BadgeCheck,
    title: "Professional profiles",
    text: "Every profile has a clean public URL, skills, bio, and real account fields."
  },
  {
    icon: Layers3,
    title: "Production stack",
    text: "Next.js App Router, Server Actions, Prisma, PostgreSQL, and TypeScript."
  }
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredDevelopers = await getFeaturedDevelopers();

  return (
    <div className="min-h-screen overflow-hidden">
      <section className="relative mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="animated-grid pointer-events-none absolute inset-x-0 top-0 h-72 opacity-50" />

        <div className="fade-up relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-zinc-950/80 px-4 py-2 text-sm text-zinc-300 shadow-lg shadow-teal-950/20">
            <span className="relative flex h-2.5 w-2.5">
              <span className="pulse-soft absolute inline-flex h-full w-full rounded-full bg-teal-300" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-300" />
            </span>
            Built for developers who ship in public
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-normal text-white sm:text-6xl lg:text-7xl">
            DevLink
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            A polished developer network where builders create public profiles, showcase skills,
            and get discovered through a real PostgreSQL-backed directory.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/create-profile"
              className="shine inline-flex items-center justify-center gap-2 rounded-lg bg-teal-300 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-xl shadow-teal-950/30 transition hover:-translate-y-1 hover:bg-teal-200"
            >
              Create Profile
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/developers"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-teal-400/40 hover:bg-zinc-900"
            >
              Browse Developers
              <UsersRound className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-zinc-800 bg-zinc-950/75 p-4 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-zinc-600"
              >
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="fade-up-delay relative">
          <div className="float-slow absolute -right-3 top-8 hidden rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm text-amber-100 shadow-xl shadow-amber-950/20 lg:block">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Server Action saved
            </div>
          </div>

          <div className="relative rounded-2xl border border-white/10 bg-zinc-950/90 p-4 shadow-2xl shadow-black/50 backdrop-blur">
            <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-300" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <Code2 className="h-5 w-5 text-zinc-500" />
            </div>

            <div className="space-y-4 font-mono text-sm">
              <p className="text-zinc-500">devlink/profile.ts</p>
              <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 shadow-inner shadow-zinc-950">
                <p><span className="text-sky-300">const</span> profile = {"{"}</p>
                <p className="pl-4"><span className="text-zinc-400">name:</span> <span className="text-emerald-300">"Sarah Wilson"</span>,</p>
                <p className="pl-4"><span className="text-zinc-400">role:</span> <span className="text-emerald-300">"Frontend Engineer"</span>,</p>
                <p className="pl-4"><span className="text-zinc-400">skills:</span> [<span className="text-emerald-300">"React"</span>, <span className="text-emerald-300">"Tailwind"</span>]</p>
                <p>{"}"}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-4 transition hover:border-zinc-600">
                  <Github className="mb-3 h-5 w-5 text-zinc-300" />
                  <p className="text-zinc-300">Open-source ready</p>
                  <div className="mt-3 h-1.5 rounded-full bg-zinc-800">
                    <div className="h-full w-4/5 rounded-full bg-teal-300" />
                  </div>
                </div>
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-4 transition hover:border-zinc-600">
                  <UsersRound className="mb-3 h-5 w-5 text-zinc-300" />
                  <p className="text-zinc-300">Searchable network</p>
                  <div className="mt-3 h-1.5 rounded-full bg-zinc-800">
                    <div className="h-full w-3/4 rounded-full bg-sky-300" />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-4">
                <div className="mb-3 flex items-center justify-between text-xs text-zinc-500">
                  <span>Live directory query</span>
                  <span className="text-emerald-300">42ms</span>
                </div>
                <div className="space-y-2">
                  {["React developer", "Prisma specialist", "API builder"].map((item) => (
                    <div key={item} className="flex items-center justify-between rounded-md bg-zinc-900/70 px-3 py-2 text-zinc-300">
                      <span>{item}</span>
                      <span className="h-2 w-2 rounded-full bg-teal-300" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-900 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
                Featured Developers
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Meet the builders</h2>
            </div>
            <Link href="/developers" className="text-sm font-semibold text-zinc-300 hover:text-white">
              View everyone
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {featuredDevelopers.map((developer) => (
              <DeveloperCard key={developer.id} developer={developer} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-900 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
              Real Product Details
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Built like a practical developer platform</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {platformHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-6 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-teal-400/40"
              >
                <item.icon className="mb-5 h-6 w-6 text-teal-300" />
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
