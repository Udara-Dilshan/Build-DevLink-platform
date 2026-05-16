import Link from "next/link";

export default function ProfileNotFound() {
  return (
    <section className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-12 text-center">
      <div className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
          Missing Profile
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-white">This developer does not exist yet.</h1>
        <p className="mt-4 text-zinc-400">
          The username may be wrong, or the profile may not have been created.
        </p>
        <Link
          href="/developers"
          className="mt-8 inline-flex rounded-lg bg-teal-300 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-teal-200"
        >
          Browse Developers
        </Link>
      </div>
    </section>
  );
}
