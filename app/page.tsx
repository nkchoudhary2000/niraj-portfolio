import Link from "next/link";
import { Hero } from "@/components/hero";
import { ProjectCard } from "@/components/project-card";
import { TestimonialCard } from "@/components/testimonial";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { getFeaturedProjects, getTestimonials, getSettings } from "@/lib/db";

export const revalidate = 60;

export default async function HomePage() {
  const [settings, featuredProjects, testimonials] = await Promise.all([
    getSettings(),
    getFeaturedProjects(),
    getTestimonials(),
  ]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return (
    <div className="space-y-16">
      <Hero settings={settings} />

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
              Featured work
            </p>
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
              Projects built for scale
            </h2>
          </div>
          <Button asChild variant="ghost">
            <Link href="/projects">Browse all projects</Link>
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
            Testimonials
          </p>
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
            Trusted by founders & teams
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-slate-900 px-8 py-10 text-white dark:border-slate-800">
        <h3 className="text-2xl font-semibold">Weekly engineering notes</h3>
        <p className="mt-2 text-slate-200">
          I share implementation notes on FastAPI, async Python, and Firebase.
          Coming soon.
        </p>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Niraj Choudhary",
          jobTitle: "Python Developer",
          url: siteUrl,
          address: {
            "@type": "Country",
            name: "India",
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Niraj Choudhary Portfolio",
          url: siteUrl,
          potentialAction: {
            "@type": "SearchAction",
            target: `${siteUrl}/projects?search={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />
    </div>
  );
}
