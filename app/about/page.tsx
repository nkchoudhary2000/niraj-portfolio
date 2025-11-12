const skills = [
  "Python",
  "FastAPI",
  "Django",
  "PostgreSQL",
  "Redis",
  "Docker",
  "AWS",
  "GCP",
  "Next.js",
];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
          About
        </p>
        <h1 className="text-4xl font-semibold text-slate-900 dark:text-white">
          Python developer focused on backend reliability.
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          I help engineering teams ship resilient APIs, data platforms, and
          dashboards with measurable performance guarantees. My work spans
          FastAPI microservices, ML experiments, and real-time products.
        </p>
      </header>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-2xl font-semibold">How I work</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            I lean on metrics, observability, and short feedback loops. From
            load tests to design docs, every project includes dashboards,
            automated deploys, and clear handoffs so teams can keep iterating
            once I’m done.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-2xl font-semibold">Skills & tools</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-slate-700 dark:text-slate-200">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-900 dark:bg-indigo-500/10 dark:text-indigo-200"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
