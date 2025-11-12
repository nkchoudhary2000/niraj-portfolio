import { getProjectFilters, getProjects } from "@/lib/db";
import { ProjectsClient } from "@/components/projects-client";

export const metadata = {
  title: "Projects - Niraj Choudhary",
  description: "Filterable showcase of Python, FastAPI, and data projects.",
};

export default async function ProjectsPage() {
  const [projects, filterOptions] = await Promise.all([
    getProjects(),
    getProjectFilters(),
  ]);

  return (
    <div className="space-y-10">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
          Projects
        </p>
        <h1 className="text-4xl font-semibold text-slate-900 dark:text-white">
          Building reliable products with Python.
        </h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
          Explore live projects, templates, and experiments filtered by stack,
          tags, and year.
        </p>
      </header>
      <ProjectsClient projects={projects} filterOptions={filterOptions} />
    </div>
  );
}
