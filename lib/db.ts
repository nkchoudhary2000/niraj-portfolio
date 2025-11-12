import { cache } from "react";
import { getAdminDb } from "@/lib/firebase-admin";
import {
  ProjectSchema,
  SettingsSchema,
  TestimonialSchema,
  type Project,
  type Settings,
  type Testimonial,
} from "@/lib/schema";
import { slugify } from "@/lib/utils";

const fallbackProjects: Project[] = [
  {
    id: "fastapi-starter-kit",
    title: "FastAPI Starter Kit",
    slug: "fastapi-starter-kit",
    summary:
      "Production-ready FastAPI boilerplate with JWT auth, async SQL, and background tasks.",
    description:
      "### Highlights\n\n- JWT auth with refresh tokens.\n- SQLModel + Alembic migrations.\n- Celery workers with Redis for background jobs.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Docker", "JWT"],
    tags: ["api", "template"],
    year: 2024,
    images: [
      "https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=1400&q=80",
    ],
    repoUrl: "https://github.com/example/fastapi-starter",
    featured: true,
    metrics: { users: 4200, stars: 2100 },
    createdAt: { seconds: Date.now() / 1000, nanoseconds: 0 },
    updatedAt: { seconds: Date.now() / 1000, nanoseconds: 0 },
  },
  {
    id: "image-insight",
    title: "Image Insight",
    slug: "image-insight",
    summary:
      "Interactive computer vision demos with real-time filters and export.",
    description:
      "Streamlit powered UI for rapid CV experiments, backed by Firebase Auth and Storage.",
    tech: ["Python", "Streamlit", "OpenCV", "Firebase"],
    tags: ["ml", "webapp"],
    year: 2023,
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    ],
    liveUrl: "https://image-insight.example.com",
    demoType: "external",
    createdAt: { seconds: Date.now() / 1000, nanoseconds: 0 },
    updatedAt: { seconds: Date.now() / 1000, nanoseconds: 0 },
  },
  {
    id: "pytasks",
    title: "PyTasks",
    slug: "pytasks",
    summary: "Task queue dashboard with metrics and alerts.",
    description:
      "Django + Celery control panel with live metrics, webhooks, and alerting.",
    tech: ["Python", "Django", "Redis", "Celery", "Next.js"],
    tags: ["saas", "dashboard"],
    year: 2022,
    images: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
    ],
    repoUrl: "https://github.com/example/pytasks",
    createdAt: { seconds: Date.now() / 1000, nanoseconds: 0 },
    updatedAt: { seconds: Date.now() / 1000, nanoseconds: 0 },
  },
];

const fallbackTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Aarav Kapoor",
    role: "CTO",
    company: "DevSprint",
    quote:
      "Niraj shipped our FastAPI backend in record time and beat our latency targets by 40%.",
    createdAt: { seconds: Date.now() / 1000, nanoseconds: 0 },
  },
  {
    id: "2",
    name: "Meera Iyengar",
    role: "Product Lead",
    company: "Visionary Labs",
    quote:
      "He brings clarity to complex data problems and always backs it with production-grade code.",
    createdAt: { seconds: Date.now() / 1000, nanoseconds: 0 },
  },
];

const fallbackSettings: Settings = {
  heroTitle: "Python Developer",
  heroSubtitle:
    "I build fast, reliable Python backends and data-driven web apps.",
  primaryCTA: "View selected work",
  socialLinks: {
    github: "https://github.com/placeholder",
    linkedin: "https://www.linkedin.com/in/placeholder",
    twitter: "https://twitter.com/placeholder",
  },
  ogImage: "",
};

const collectionToSchema = {
  projects: ProjectSchema,
  testimonials: TestimonialSchema,
  settings: SettingsSchema,
};

async function fetchCollection<T>(
  collection: "projects" | "testimonials" | "settings",
): Promise<T> {
  const db = getAdminDb();
  if (!db) {
    switch (collection) {
      case "projects":
        return fallbackProjects as T;
      case "testimonials":
        return fallbackTestimonials as T;
      case "settings":
        return fallbackSettings as T;
    }
  }

  if (collection === "settings") {
    try {
      const doc = await db.collection(collection).doc("default").get();
      if (!doc.exists) {
        return fallbackSettings as T;
      }
      return SettingsSchema.parse(doc.data() ?? {}) as T;
    } catch (error) {
      console.warn(
        "Failed to load settings from Firestore, falling back to defaults.",
        error,
      );
      return fallbackSettings as T;
    }
  }

  const collectionRef = db.collection(collection);
  let queryRef: FirebaseFirestore.Query = collectionRef;
  if (collection === "projects") {
    queryRef = collectionRef.orderBy("year", "desc");
  } else if (collection === "testimonials") {
    queryRef = collectionRef.orderBy("createdAt", "desc");
  }
  try {
    const snapshot = await queryRef.get();
    const data = snapshot.docs.map((doc) =>
      collectionToSchema[collection as keyof typeof collectionToSchema].parse({
        id: doc.id,
        ...doc.data(),
      }),
    );

    return data as T;
  } catch (error) {
    console.warn(
      `Failed to load ${collection} from Firestore, falling back to defaults.`,
      error,
    );
    switch (collection) {
      case "projects":
        return fallbackProjects as T;
      case "testimonials":
        return fallbackTestimonials as T;
      default:
        return fallbackSettings as T;
    }
  }
}

export const getProjects = cache(async () => {
  const projects = await fetchCollection<Project[]>("projects");
  return projects.sort((a, b) => b.year - a.year);
});

export const getProjectBySlug = cache(async (slug: string) => {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
});

export const getFeaturedProjects = cache(async () => {
  const projects = await getProjects();
  return projects.filter((project) => project.featured);
});

export const getTestimonials = cache(async () => {
  return fetchCollection<Testimonial[]>("testimonials");
});

export const getSettings = cache(async () => {
  return fetchCollection<Settings>("settings");
});

export const getProjectFilters = cache(async () => {
  const projects = await getProjects();
  const tech = Array.from(new Set(projects.flatMap((p) => p.tech))).sort();
  const tags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort();
  const years = Array.from(new Set(projects.map((p) => p.year))).sort(
    (a, b) => b - a,
  );
  return { tech, tags, years };
});

export function ensureSlug(title: string, slug?: string) {
  if (slug) return slug;
  return slugify(title);
}
