const sections = [
  {
    title: "Editor & Terminal",
    items: ["VS Code Insiders + Copilot", "WezTerm", "Fish shell"],
  },
  {
    title: "Backend stack",
    items: [
      "FastAPI / Django",
      "Celery + Redis",
      "PostgreSQL",
      "Prisma + SQLModel",
    ],
  },
  {
    title: "Cloud & infra",
    items: ["AWS Lambda + ECS", "GCP Cloud Run", "Vercel", "Fly.io"],
  },
];

export default function UsesPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
          Uses
        </p>
        <h1 className="text-4xl font-semibold text-slate-900 dark:text-white">
          Tools I rely on daily.
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          From editors to observability, here is the tooling powering my
          workflow.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {sections.map((section) => (
          <article
            key={section.title}
            className="rounded-2xl border border-slate-200 bg-white/90 p-6 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              {section.title}
            </h2>
            <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-300">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
