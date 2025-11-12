"use client";

import * as React from "react";
import { Project } from "@/lib/schema";
import { ProjectCard } from "@/components/project-card";
import { ProjectFilters } from "@/components/project-filters";

type FilterOptions = {
  tech: string[];
  tags: string[];
  years: number[];
};

export function ProjectsClient({
  projects,
  filterOptions,
}: {
  projects: Project[];
  filterOptions: FilterOptions;
}) {
  const [filters, setFilters] = React.useState({
    search: "",
    tech: [] as string[],
    year: "",
    tags: [] as string[],
  });

  const filtered = React.useMemo(() => {
    return projects.filter((project) => {
      const search = filters.search.toLowerCase();
      const searchMatch =
        !search ||
        project.title.toLowerCase().includes(search) ||
        project.summary.toLowerCase().includes(search);
      const yearMatch = filters.year
        ? project.year.toString() === filters.year
        : true;
      const techMatch =
        filters.tech.length === 0 ||
        filters.tech.every((tech) => project.tech.includes(tech));
      const tagMatch =
        filters.tags.length === 0 ||
        filters.tags.every((tag) => project.tags.includes(tag));
      return searchMatch && yearMatch && techMatch && tagMatch;
    });
  }, [projects, filters]);

  return (
    <div className="grid gap-8 md:grid-cols-[320px,1fr]">
      <ProjectFilters
        filters={filters}
        onChange={setFilters}
        techOptions={filterOptions.tech}
        yearOptions={filterOptions.years}
        tagOptions={filterOptions.tags}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {filtered.length === 0 && (
          <p className="text-slate-600 dark:text-slate-300">
            Nothing matches those filters yet. Try clearing selections.
          </p>
        )}
      </div>
    </div>
  );
}
