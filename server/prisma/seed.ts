import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const seedTasks = [
  {
    title: "Prepare product backlog review",
    description: "Collect open requests and group them by customer impact.",
    priority: "HIGH" as const,
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2)
  },
  {
    title: "Polish onboarding checklist",
    description: "Tighten labels and remove duplicate steps from the setup flow.",
    priority: "MEDIUM" as const,
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5)
  },
  {
    title: "Archive completed sprint notes",
    description: "Move final notes into the team knowledge base.",
    priority: "LOW" as const,
    completed: true
  }
];

const main = async () => {
  await prisma.task.createMany({
    data: seedTasks,
    skipDuplicates: true
  });
};

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
