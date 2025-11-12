"use client";

import { Input } from "@/components/ui/input";

type Filters = {
  search: string;
  tech: string[];
  year: string;
  tags: string[];
};

type Props = {
  filters: Filters;
  onChange: (value: Filters) => void;
  techOptions: string[];
  yearOptions: number[];
  tagOptions: string[];
};

export function ProjectFilters({
  filters,
  onChange,
  techOptions,
  yearOptions,
  tagOptions,
}: Props) {
  const toggleTech = (tech: string) => {
    onChange({
      ...filters,
      tech: filters.tech.includes(tech)
        ? filters.tech.filter((item) => item !== tech)
        : [...filters.tech, tech],
    });
  };

  const toggleTag = (tag: string) => {
    onChange({
      ...filters,
      tags: filters.tags.includes(tag)
        ? filters.tags.filter((item) => item !== tag)
        : [...filters.tags, tag],
    });
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/70">
      <div>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Search
        </label>
        <Input
          placeholder="Search by title, summary, or tech..."
          value={filters.search}
          onChange={(event) =>
            onChange({ ...filters, search: event.target.value })
          }
          className="mt-2"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Year
        </label>
        <select
          value={filters.year}
          onChange={(event) =>
            onChange({ ...filters, year: event.target.value })
          }
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="">All years</option>
          {yearOptions.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Tech
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {techOptions.map((tech) => {
            const active = filters.tech.includes(tech);
            return (
              <button
                key={tech}
                type="button"
                onClick={() => toggleTech(tech)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "border-indigo-500 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                    : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-400"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Tags
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {tagOptions.map((tag) => {
            const active = filters.tags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "border-indigo-500 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                    : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-400"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
