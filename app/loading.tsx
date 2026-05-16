export default function Loading() {
  return (
    <section className="mx-auto min-h-screen w-full max-w-7xl px-6 py-16 lg:px-8">
      <div className="mb-8 h-10 w-64 animate-pulse rounded-lg bg-zinc-900" />
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
            <div className="mb-5 flex items-center gap-4">
              <div className="h-14 w-14 animate-pulse rounded-lg bg-zinc-900" />
              <div className="space-y-2">
                <div className="h-4 w-32 animate-pulse rounded bg-zinc-900" />
                <div className="h-3 w-20 animate-pulse rounded bg-zinc-900" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full animate-pulse rounded bg-zinc-900" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-zinc-900" />
              <div className="h-3 w-2/3 animate-pulse rounded bg-zinc-900" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
