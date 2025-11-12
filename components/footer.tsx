import Link from "next/link";

type FooterProps = {
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
  };
};

export function Footer({ socialLinks }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>
          Copyright {new Date().getFullYear()} Niraj Choudhary. Built with
          Next.js & Firebase.
        </p>
        <div className="flex gap-4">
          {Object.entries(socialLinks).map(([label, href]) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-indigo-600"
            >
              {label.charAt(0).toUpperCase() + label.slice(1)}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
