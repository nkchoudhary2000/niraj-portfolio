import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(process.cwd(), ".env.local") });
import { getAdminDb } from "../lib/firebase-admin";

async function main() {
  const db = getAdminDb();
  if (!db) {
    throw new Error(
      "Firebase Admin credentials are missing. Check your env variables.",
    );
  }

  const projects = [
    {
      id: "fastapi-starter-kit",
      title: "FastAPI Starter Kit",
      slug: "fastapi-starter-kit",
      summary:
        "Production-ready FastAPI boilerplate with JWT auth, async SQL, and background tasks.",
      description:
        "FastAPI project template with opinionated tooling, JWT auth, Celery workers, and infrastructure as code.",
      tech: ["Python", "FastAPI", "PostgreSQL", "Docker", "JWT"],
      tags: ["api", "template"],
      year: 2024,
      images: ["/images/fastapi.png"],
      repoUrl: "https://github.com/placeholder/fastapi-kit",
      featured: true,
      metrics: { users: 4200, latencyMs: 95 },
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "image-insight",
      title: "Image Insight",
      slug: "image-insight",
      summary:
        "Interactive computer vision demos with real-time filters and export.",
      description:
        "Streamlit playground with WebRTC video capture, OpenCV pipelines, and Firebase-backed sharing.",
      tech: ["Python", "Streamlit", "OpenCV", "Firebase"],
      tags: ["ml", "webapp"],
      year: 2023,
      images: ["/images/image-insight.png"],
      liveUrl: "https://example.com",
      demoType: "external",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "pytasks",
      title: "PyTasks",
      slug: "pytasks",
      summary: "Task queue dashboard with metrics and alerts.",
      description:
        "Django+Next.js dashboard for Celery jobs with Redis-backed websockets and Ops metrics.",
      tech: ["Python", "Django", "Redis", "Celery", "Next.js"],
      tags: ["saas", "dashboard"],
      year: 2022,
      images: ["/images/pytasks.png"],
      repoUrl: "https://github.com/placeholder/pytasks",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const testimonials = [
    {
      id: "testimonial-1",
      name: "Aarav Kapoor",
      role: "CTO",
      company: "DevSprint",
      quote:
        "Niraj delivered our FastAPI backend ahead of schedule and unlocked new product bets.",
      createdAt: new Date(),
    },
    {
      id: "testimonial-2",
      name: "Meera Iyengar",
      role: "Product Lead",
      company: "Visionary Labs",
      quote:
        "He navigated complex ML workloads with clarity and made it usable for the team.",
      createdAt: new Date(),
    },
  ];

  const settings = {
    heroTitle: "Python Developer",
    heroSubtitle:
      "I build fast, reliable Python backends and data-driven web apps.",
    primaryCTA: "View selected work",
    socialLinks: {
      github: "https://github.com/placeholder",
      linkedin: "https://linkedin.com/in/placeholder",
      twitter: "https://twitter.com/placeholder",
    },
    ogImage: "",
  };

  await Promise.all(
    projects.map((project) =>
      db.collection("projects").doc(project.id).set(project, { merge: true }),
    ),
  );

  await Promise.all(
    testimonials.map((testimonial) =>
      db
        .collection("testimonials")
        .doc(testimonial.id)
        .set(testimonial, { merge: true }),
    ),
  );

  await db.collection("settings").doc("default").set(settings, { merge: true });

  console.log("Seed complete.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
