import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact - Niraj Choudhary",
  description: "Send a note about Python backend or data projects.",
};

export default function ContactPage() {
  return (
    <div className="grid gap-10 md:grid-cols-[2fr,1fr]">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
          Contact
        </p>
        <h1 className="text-4xl font-semibold text-slate-900 dark:text-white">
          Tell me about the product you’re building.
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          I typically respond within two business days. Please include goals,
          timeline, and relevant context so I can dive in quickly.
        </p>
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <ContactForm />
        </div>
      </section>
      <aside className="space-y-6 rounded-3xl border border-slate-200 bg-slate-900/90 p-8 text-white dark:border-slate-800">
        <div>
          <p className="text-sm uppercase tracking-wide text-indigo-200">
            Location
          </p>
          <p className="mt-2 text-lg">Based in India | Remote friendly</p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-wide text-indigo-200">
            Clients
          </p>
          <p className="mt-2 text-lg">
            Fintech, computer vision, and product teams needing Python
            expertise.
          </p>
        </div>
      </aside>
    </div>
  );
}
