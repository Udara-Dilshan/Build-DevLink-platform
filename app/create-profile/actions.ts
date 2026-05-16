"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { normalizeUsername, parseSkills } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export type CreateProfileState = {
  message?: string;
  fieldErrors?: {
    name?: string;
    username?: string;
    email?: string;
    bio?: string;
    skills?: string;
  };
};

export async function createProfileAction(
  _previousState: CreateProfileState,
  formData: FormData
): Promise<CreateProfileState> {
  const name = String(formData.get("name") ?? "").trim();
  const username = normalizeUsername(String(formData.get("username") ?? ""));
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const bio = String(formData.get("bio") ?? "").trim();
  const skills = parseSkills(String(formData.get("skills") ?? ""));

  const fieldErrors: CreateProfileState["fieldErrors"] = {};

  if (name.length < 2) {
    fieldErrors.name = "Name must be at least 2 characters.";
  }

  if (username.length < 3) {
    fieldErrors.username = "Username must be at least 3 characters and use letters, numbers, or underscores.";
  }

  if (!email.includes("@")) {
    fieldErrors.email = "Enter a valid email address.";
  }

  if (bio.length < 20) {
    fieldErrors.bio = "Bio must be at least 20 characters.";
  }

  if (skills.length === 0) {
    fieldErrors.skills = "Add at least one skill.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      message: "Please fix the highlighted fields.",
      fieldErrors
    };
  }

  try {
    await prisma.user.create({
      data: {
        name,
        username,
        email,
        bio,
        skills
      }
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return {
        message: "A profile with this username or email already exists."
      };
    }

    return {
      message: "Something went wrong while creating the profile. Check your database connection and try again."
    };
  }

  revalidatePath("/");
  revalidatePath("/developers");
  redirect(`/profile/${username}`);
}
