import { Search, SlidersHorizontal } from "lucide-react";

export function SearchBar({ defaultValue }: { defaultValue?: string }) {
  return (
    <form action="/developers" className="relative w-full md:max-w-md">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
      <input
        type="search"
        name="search"
        defaultValue={defaultValue}
        placeholder="Search developers..."
        className="h-14 w-full rounded-xl border border-zinc-700 bg-zinc-900/95 pl-12 pr-14 text-sm text-white shadow-2xl shadow-black/30 outline-none transition placeholder:text-zinc-400 hover:border-zinc-600 focus:border-teal-400 focus:shadow-teal-950/30"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-200 transition hover:border-teal-400/50 hover:bg-zinc-700 hover:text-white"
      >
        <SlidersHorizontal className="h-4 w-4" />
      </button>
    </form>
  );
}
