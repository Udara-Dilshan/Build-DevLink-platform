import { SearchBar } from "@/components/search-bar";
import { DeveloperCard } from "@/components/developer-card";
import { getDevelopers } from "@/lib/users";
import { BadgeCheck, Code2, Filter, Search, Sparkles, UsersRound } from "lucide-react";

type DevelopersPageProps = {
  searchParams: Promise<{
    search?: string;
  }>;
};

export const dynamic = "force-dynamic";

export default async function DevelopersPage({ searchParams }: DevelopersPageProps) {
  const { search = "" } = await searchParams;
  const developers = await getDevelopers(search);

  return (
    <section className="mx-auto min-h-screen w-full max-w-7xl px-6 py-12 lg:px-8">
      <div className="fade-up relative mb-8 overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-900/75 p-6 shadow-2xl shadow-black/30 md:p-8">
        <div className="animated-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute right-0 top-0 h-32 w-64 bg-gradient-to-l from-teal-400/10 to-transparent" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
            <Filter className="h-4 w-4" />
            Developer Directory
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-white md:text-5xl">
            Find your next collaborator
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Search by name, username, or skill. Try React, Prisma, APIs, or Tailwind CSS.
          </p>
        </div>
        <SearchBar defaultValue={search} />
        </div>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-700/80 bg-zinc-900/85 p-4 shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:border-teal-400/40">
          <p className="flex items-center gap-2 text-sm text-zinc-400">
            <UsersRound className="h-4 w-4 text-teal-300" />
            Results
          </p>
          <p className="mt-2 text-2xl font-semibold text-white">{developers.length}</p>
        </div>
        <div className="rounded-xl border border-zinc-700/80 bg-zinc-900/85 p-4 shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:border-amber-300/40">
          <p className="flex items-center gap-2 text-sm text-zinc-400">
            <Sparkles className="h-4 w-4 text-amber-300" />
            Search mode
          </p>
          <p className="mt-2 text-2xl font-semibold text-white">{search ? "Filtered" : "All"}</p>
        </div>
        <div className="rounded-xl border border-zinc-700/80 bg-zinc-900/85 p-4 shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:border-sky-300/40">
          <p className="flex items-center gap-2 text-sm text-zinc-400">
            <Search className="h-4 w-4 text-sky-300" />
            Matching fields
          </p>
          <p className="mt-2 text-2xl font-semibold text-white">Name + Skills</p>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {["React", "Next.js", "Prisma", "PostgreSQL", "APIs"].map((term) => (
          <a
            key={term}
            href={`/developers?search=${encodeURIComponent(term)}`}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/90 px-3 py-2 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-teal-400/50 hover:bg-zinc-800 hover:text-white"
          >
            <Code2 className="h-3.5 w-3.5 text-teal-300" />
            {term}
          </a>
        ))}
        <a
          href="/developers"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/90 px-3 py-2 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
        >
          <BadgeCheck className="h-3.5 w-3.5 text-amber-300" />
          Show all
        </a>
      </div>

      {developers.length > 0 ? (
        <div className="fade-up-delay grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {developers.map((developer) => (
            <DeveloperCard key={developer.id} developer={developer} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-10 text-center shadow-2xl shadow-black/30">
          <p className="text-lg font-semibold text-white">No developers found</p>
          <p className="mt-2 text-zinc-400">Try a different search term or create a new profile.</p>
        </div>
      )}
    </section>
  );
}
