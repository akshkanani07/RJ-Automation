import { PrismaClient } from "@prisma/client";
import { sampleProjects } from "../src/lib/sample-projects";

const prisma = new PrismaClient();

async function main() {
  for (const project of sampleProjects) {
    const { id, ...projectData } = project;
    void id;
    await prisma.project.upsert({
      where: { slug: project.slug },
      create: {
        ...projectData,
        projectDate: new Date(project.projectDate),
      },
      update: {
        ...projectData,
        projectDate: new Date(project.projectDate),
      },
    });
  }
  console.log(`Seeded ${sampleProjects.length} editable sample projects.`);
}

main()
  .catch((error: unknown) => {
    console.error("Could not seed sample projects:", error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
