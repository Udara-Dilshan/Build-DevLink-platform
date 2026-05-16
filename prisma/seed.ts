import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const developers = [
  {
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
    bio: "Full-stack developer focused on Next.js, accessible design, and clean product experiences.",
    skills: ["Next.js", "React", "TypeScript", "PostgreSQL"]
  },
  {
    name: "Sarah Wilson",
    username: "sarahwilson",
    email: "sarah@example.com",
    bio: "Frontend engineer who loves design systems, performance, and building interfaces that feel effortless.",
    skills: ["React", "Tailwind CSS", "UI Design", "Testing"]
  },
  {
    name: "Alex Kumar",
    username: "alexkumar",
    email: "alex@example.com",
    bio: "Backend-minded product engineer building reliable APIs, data models, and developer tools.",
    skills: ["Node.js", "Prisma", "PostgreSQL", "APIs"]
  }
];

async function main() {
  for (const developer of developers) {
    await prisma.user.upsert({
      where: { username: developer.username },
      update: developer,
      create: developer
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
