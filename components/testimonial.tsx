import { Testimonial } from "@/lib/schema";

type Props = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: Props) {
  return (
    <figure className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <blockquote className="text-xl font-medium text-slate-900 dark:text-slate-50">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        {testimonial.name} | {testimonial.role}
        {testimonial.company ? ` @ ${testimonial.company}` : null}
      </figcaption>
    </figure>
  );
}
