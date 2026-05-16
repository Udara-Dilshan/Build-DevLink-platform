"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { createProfileAction, type CreateProfileState } from "@/app/create-profile/actions";

const initialState: CreateProfileState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="shine w-full rounded-lg bg-teal-300 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-xl shadow-teal-950/30 transition hover:-translate-y-1 hover:bg-teal-200 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {pending ? "Creating..." : "Create profile"}
    </button>
  );
}

export function ProfileForm() {
  const [state, formAction] = useActionState(createProfileAction, initialState);

  return (
    <form action={formAction} className="fade-up rounded-2xl border border-zinc-800 bg-zinc-950/90 p-6 shadow-2xl shadow-black/30 sm:p-8">
      {state.message ? (
        <div className="mb-6 rounded-lg border border-red-900/70 bg-red-950/30 px-4 py-3 text-sm text-red-200">
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" placeholder="Ada Lovelace" error={state.fieldErrors?.name} />
        <Field label="Username" name="username" placeholder="adalovelace" error={state.fieldErrors?.username} />
        <Field label="Email" name="email" type="email" placeholder="ada@example.com" error={state.fieldErrors?.email} />
        <Field label="Skills" name="skills" placeholder="React, Prisma, APIs" error={state.fieldErrors?.skills} />
      </div>

      <div className="mt-5">
        <label htmlFor="bio" className="mb-2 block text-sm font-medium text-zinc-200">
          Bio
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={5}
          placeholder="Tell people what you build, what you enjoy, and how you work."
          className="w-full resize-none rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-400 hover:border-zinc-600 focus:border-teal-400 focus:shadow-lg focus:shadow-teal-950/30"
        />
        {state.fieldErrors?.bio ? <p className="mt-2 text-sm text-red-300">{state.fieldErrors.bio}</p> : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-500">Separate skills with commas.</p>
        <SubmitButton />
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  error,
  type = "text"
}: {
  label: string;
  name: string;
  placeholder: string;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-zinc-200">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="h-12 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 text-sm text-white outline-none transition placeholder:text-zinc-400 hover:border-zinc-600 focus:border-teal-400 focus:shadow-lg focus:shadow-teal-950/30"
      />
      {error ? <p className="mt-2 text-sm text-red-300">{error}</p> : null}
    </div>
  );
}
