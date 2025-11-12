import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MDXContent } from "@/lib/mdx";
import { JsonLd } from "@/components/jsonld";
import { Github, ExternalLink, PlayCircle } from "lucide-react";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  const title = `${project.title} - Niraj Choudhary`;
  return {
    title,
    description: project.summary,
    openGraph: {
      title,
      description: project.summary,
      images: project.images?.[0] ? [{ url: project.images[0] }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    author: {
      "@type": "Person",
      name: "Niraj Choudhary",
    },
    datePublished: `${project.year}-01-01`,
    about: project.summary,
  };

  return (
    <article className="space-y-10">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
          Project
        </p>
        <h1 className="mt-2 text-4xl font-semibold text-slate-900 dark:text-white">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.tech.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          {project.liveUrl && (
            <Button asChild>
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                Run demo <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button asChild variant="ghost">
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                Read code <Github className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {(project.images ?? []).map((image) => (
          <div
            key={image}
            className="relative h-72 overflow-hidden rounded-2xl bg-slate-100"
          >
            <Image
              src={image}
              alt={project.title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {project.metrics && (
        <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/70 md:grid-cols-3">
          {project.metrics.users && (
            <div>
              <p className="text-sm text-slate-500">Monthly users</p>
              <p className="text-2xl font-semibold">
                {project.metrics.users.toLocaleString()}
              </p>
            </div>
          )}
          {project.metrics.stars && (
            <div>
              <p className="text-sm text-slate-500">GitHub stars</p>
              <p className="text-2xl font-semibold">
                {project.metrics.stars.toLocaleString()}
              </p>
            </div>
          )}
          {project.metrics.latencyMs && (
            <div>
              <p className="text-sm text-slate-500">P95 latency</p>
              <p className="text-2xl font-semibold">
                {project.metrics.latencyMs}ms
              </p>
            </div>
          )}
        </div>
      )}

      {project.demoType === "embed" && project.liveUrl ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <iframe
            src={project.liveUrl}
            title={`${project.title} live demo`}
            loading="lazy"
            className="h-[600px] w-full"
          />
        </div>
      ) : project.demoType === "video" && project.liveUrl ? (
        <video
          controls
          poster={project.images?.[0]}
          className="w-full rounded-2xl"
          preload="none"
        >
          <source src={project.liveUrl} type="video/mp4" />
        </video>
      ) : project.liveUrl ? (
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <PlayCircle className="h-10 w-10 text-indigo-500" />
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              Live demo
            </p>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600"
            >
              Open in new tab
            </a>
          </div>
        </div>
      ) : null}

      <MDXContent content={project.description} />
      <JsonLd data={jsonLd} />
    </article>
  );
}
