import { z } from "zod";

const timestampSchema = z.object({
  seconds: z.number(),
  nanoseconds: z.number(),
});

export const ProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  summary: z.string().max(200),
  description: z.string().default(""),
  tech: z.array(z.string()),
  tags: z.array(z.string()),
  year: z.number(),
  images: z.array(z.string()),
  repoUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
  demoType: z.enum(["embed", "external", "video"]).optional(),
  featured: z.boolean().optional(),
  metrics: z
    .object({
      users: z.number().optional(),
      stars: z.number().optional(),
      latencyMs: z.number().optional(),
    })
    .optional(),
  createdAt: timestampSchema.optional(),
  updatedAt: timestampSchema.optional(),
});

export type Project = z.infer<typeof ProjectSchema>;

export const TestimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  company: z.string().optional(),
  avatarUrl: z.string().optional(),
  quote: z.string(),
  projectId: z.string().optional(),
  createdAt: timestampSchema.optional(),
});
export type Testimonial = z.infer<typeof TestimonialSchema>;

export const SettingsSchema = z.object({
  heroTitle: z.string(),
  heroSubtitle: z.string(),
  primaryCTA: z.string(),
  socialLinks: z.object({
    github: z.string().url(),
    linkedin: z.string().url(),
    twitter: z.string().url(),
  }),
  ogImage: z.string().optional(),
});

export type Settings = z.infer<typeof SettingsSchema>;

export const ContactSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  message: z.string(),
  createdAt: timestampSchema.optional(),
  read: z.boolean().optional(),
});

export type ContactMessage = z.infer<typeof ContactSchema>;
