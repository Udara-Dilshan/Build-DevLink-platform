import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, CalendarDays, Mail, MessageCircle, UserRound, Zap } from "lucide-react";
import { notFound } from "next/navigation";

import { SkillBadge } from "@/components/skill-badge";
import { getDeveloperByUsername } from "@/lib/users";
import { getInitials } from "@/lib/format";

type ProfilePageProps = {
  params: Promise<{
    username: string;
  }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  const developer = await getDeveloperByUsername(username);

  if (!developer) {
    return {
      title: "Profile not found | DevLink"
    };
  }

  return {
    title: `${developer.name} | DevLink`,
    description: developer.bio
  };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;
  const developer = await getDeveloperByUsername(username);

  if (!developer) {
    notFound();
  }

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-12 lg:px-8">
      <div className="fade-up w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl shadow-black/40">
        <div className="relative h-36 border-b border-zinc-800 bg-gradient-to-r from-zinc-950 via-teal-950/50 to-sky-950/40">
          <div className="animated-grid absolute inset-0 opacity-40" />
          <div className="absolute right-6 top-6 rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm font-medium text-teal-100">
            Open to connect
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-8 md:-mt-20 md:flex-row md:items-start">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-teal-300/30 bg-gradient-to-br from-zinc-950 via-zinc-900 to-teal-950 text-4xl font-semibold text-white shadow-2xl shadow-black/50">
              {getInitials(developer.name)}
            </div>

          <div className="flex-1">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <h1 className="flex flex-wrap items-center gap-3 text-4xl font-semibold text-white">
                  {developer.name}
                  <BadgeCheck className="h-7 w-7 text-teal-300" />
                </h1>
                <p className="mt-2 inline-flex items-center gap-2 text-zinc-400">
                  <UserRound className="h-4 w-4" />@{developer.username}
                </p>
              </div>
              <Link
                href="/developers"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-zinc-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Developers
              </Link>
            </div>

            <p className="mt-6 text-lg leading-8 text-zinc-300">{developer.bio}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-4 transition hover:border-zinc-600">
                <p className="mb-2 flex items-center gap-2 text-sm text-zinc-400">
                  <Mail className="h-4 w-4" />
                  Email
                </p>
                <p className="break-all font-medium text-white">{developer.email}</p>
              </div>
              <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-4 transition hover:border-zinc-600">
                <p className="mb-2 flex items-center gap-2 text-sm text-zinc-400">
                  <CalendarDays className="h-4 w-4" />
                  Joined
                </p>
                <p className="font-medium text-white">
                  {developer.createdAt.toLocaleDateString("en", {
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                  })}
                </p>
              </div>
              <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-4 transition hover:border-zinc-600">
                <p className="mb-2 flex items-center gap-2 text-sm text-zinc-400">
                  <Zap className="h-4 w-4" />
                  Stack match
                </p>
                <p className="font-medium text-white">{developer.skills.length} verified skills</p>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
                Skills
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {developer.skills.map((skill) => (
                  <SkillBadge key={skill}>{skill}</SkillBadge>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${developer.email}`}
                className="shine inline-flex items-center justify-center gap-2 rounded-lg bg-teal-300 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:-translate-y-1 hover:bg-teal-200"
              >
                <MessageCircle className="h-4 w-4" />
                Contact developer
              </a>
              <Link
                href="/create-profile"
                className="inline-flex items-center justify-center rounded-lg border border-zinc-800 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:-translate-y-1 hover:border-teal-400/40 hover:bg-zinc-900"
              >
                Create your profile
              </Link>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
