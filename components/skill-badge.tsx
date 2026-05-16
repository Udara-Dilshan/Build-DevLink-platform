import type { ReactNode } from "react";

export function SkillBadge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-zinc-600 bg-zinc-800/95 px-3 py-1 text-sm font-medium text-zinc-100 shadow-sm shadow-black/20 transition hover:-translate-y-0.5 hover:border-teal-400/50 hover:bg-zinc-700 hover:text-white">
      {children}
    </span>
  );
}
