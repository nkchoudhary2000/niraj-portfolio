import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { Project } from "@/lib/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70">
      <div className="relative h-48 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
        <Image
          src={
            project.images?.[0] ??
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
          }
          alt={project.title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
        <span>{project.year}</span>
        {project.tags.slice(0, 2).map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>
      <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
        {project.title}
      </h3>
      <p className="text-slate-600 dark:text-slate-300">{project.summary}</p>
      <div className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Badge
            key={tech}
            className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {tech}
          </Badge>
        ))}
      </div>
      <div className="mt-auto flex flex-wrap gap-3">
        <Button asChild>
          <Link href={`/projects/${project.slug}`}>View details</Link>
        </Button>
        {project.liveUrl && (
          <Button asChild variant="ghost">
            <Link href={project.liveUrl} target="_blank" rel="noreferrer">
              Live <ExternalLink className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        )}
        {project.repoUrl && (
          <Button asChild variant="ghost">
            <Link href={project.repoUrl} target="_blank" rel="noreferrer">
              Code <Github className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
    </article>
  );
}
