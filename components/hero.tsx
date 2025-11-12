import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings } from "@/lib/schema";

type HeroProps = {
  settings: Settings;
};

export function Hero({ settings }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-white px-6 py-16 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
      <Badge className="mb-6 w-fit bg-indigo-100 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-100">
        {settings.heroTitle} | India
      </Badge>
      <h1 className="text-4xl font-semibold text-slate-950 leading-tight dark:text-white md:text-5xl">
        Niraj Choudhary
      </h1>
      <p className="mt-4 text-2xl text-slate-700 dark:text-slate-300">
        {settings.heroSubtitle}
      </p>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
        I build fast, reliable Python backends and data-driven web apps powered by
        Firebase, FastAPI, and modern cloud tooling.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button asChild size="lg">
          <Link href="/projects">{settings.primaryCTA}</Link>
        </Button>
        <Button asChild variant="ghost" size="lg">
          <Link href="/contact">Work together</Link>
        </Button>
      </div>
    </section>
  );
}
