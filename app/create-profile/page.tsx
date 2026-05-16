import { ProfileForm } from "@/components/profile-form";
import { BadgeCheck, Database, ShieldCheck } from "lucide-react";

export default function CreateProfilePage() {
  return (
    <section className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12 lg:px-8">
      <div className="fade-up mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
          Create Profile
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Show the developer world what you do.</h1>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Add your basics, list your skills, and DevLink will create a searchable public profile.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.55fr]">
        <ProfileForm />

        <aside className="fade-up-delay space-y-4">
          {[
            {
              icon: BadgeCheck,
              title: "Clean public identity",
              text: "The username becomes a shareable profile route."
            },
            {
              icon: Database,
              title: "Saved in PostgreSQL",
              text: "Server Actions write directly through Prisma."
            },
            {
              icon: ShieldCheck,
              title: "Validated input",
              text: "Basic checks keep profiles consistent."
            }
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-teal-400/40"
            >
              <item.icon className="mb-4 h-5 w-5 text-teal-300" />
              <h2 className="font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{item.text}</p>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
