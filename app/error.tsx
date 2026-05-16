"use client";

import { RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-12 text-center">
      <div className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 p-10 shadow-2xl shadow-black/40">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
          Something needs attention
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-white">DevLink could not load this view.</h1>
        <p className="mt-4 text-zinc-400">
          Check that your Neon URLs are saved in `.env`, then push and seed the database.
        </p>
        <button
          type="button"
          onClick={reset}
          className="shine mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-teal-300 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:-translate-y-1 hover:bg-teal-200"
        >
          <RotateCcw className="h-4 w-4" />
          Try again
        </button>
      </div>
    </section>
  );
}
