export default function DevelopersLoading() {
  return (
    <section className="mx-auto min-h-screen w-full max-w-7xl px-6 py-12 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <div className="h-4 w-48 animate-pulse rounded bg-zinc-900" />
          <div className="h-10 w-80 max-w-full animate-pulse rounded bg-zinc-900" />
          <div className="h-4 w-96 max-w-full animate-pulse rounded bg-zinc-900" />
        </div>
        <div className="h-12 w-full animate-pulse rounded-lg bg-zinc-900 md:max-w-sm" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
            <div className="mb-5 h-14 w-14 animate-pulse rounded-lg bg-zinc-900" />
            <div className="mb-4 h-5 w-36 animate-pulse rounded bg-zinc-900" />
            <div className="space-y-2">
              <div className="h-3 w-full animate-pulse rounded bg-zinc-900" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-zinc-900" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
