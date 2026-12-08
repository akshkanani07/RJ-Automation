import { HomeSections } from "@/components/sections/home";
import { getFeaturedProjects } from "@/lib/projects";

export default async function Home() {
  const projects = await getFeaturedProjects();
  return <HomeSections projects={projects} />;
}
