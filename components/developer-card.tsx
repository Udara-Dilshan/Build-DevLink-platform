import type { User } from "@prisma/client";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CheckCircle2, Clock3, Sparkles } from "lucide-react";

import { getInitials } from "@/lib/format";
import { SkillBadge } from "@/components/skill-badge";

export function DeveloperCard({ developer }: { developer: User }) {
  return (
    <Link
      href={`/profile/${developer.username}`}
      className="group shine relative flex min-h-[21rem] flex-col rounded-xl border border-zinc-700/80 bg-zinc-900/90 p-5 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-teal-400/50 hover:bg-zinc-800/95 hover:shadow-teal-950/20"
    >
      <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/70 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-zinc-600 bg-gradient-to-br from-zinc-800 via-zinc-900 to-teal-900 text-lg font-semibold text-white shadow-lg shadow-black/30 transition group-hover:scale-105">
            {getInitials(developer.name)}
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-white">{developer.name}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-zinc-400">
              @{developer.username}
              <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" />
            </p>
          </div>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800/80 transition group-hover:border-teal-400/50 group-hover:bg-zinc-700">
          <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:text-white" />
        </span>
      </div>

      <p className="line-clamp-2 text-sm leading-6 text-zinc-200">{developer.bio}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {developer.skills.slice(0, 4).map((skill) => (
          <SkillBadge key={skill}>{skill}</SkillBadge>
        ))}
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3 pt-6 text-xs text-zinc-500">
        <span className="rounded-lg border border-zinc-700 bg-zinc-950/55 px-3 py-2">
          <span className="mb-1 flex items-center gap-1.5">
            <BriefcaseBusiness className="h-3.5 w-3.5 text-teal-300" />
            Status
          </span>
          <span className="text-zinc-300">Available</span>
        </span>
        <span className="rounded-lg border border-zinc-700 bg-zinc-950/55 px-3 py-2">
          <span className="mb-1 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Skills
          </span>
          <span className="text-zinc-300">{developer.skills.length}</span>
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-zinc-800 pt-4 text-xs text-zinc-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          Public profile
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="h-3.5 w-3.5 text-sky-300" />
          Open to connect
        </span>
      </div>
    </Link>
  );
}
