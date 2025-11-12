"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import { slugify } from "@/lib/utils";
import { Project } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploader } from "./image-uploader";

const schema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  summary: z.string().min(20).max(200),
  description: z.string().min(20),
  tech: z.string(),
  tags: z.string(),
  year: z.coerce.number().min(2000),
  repoUrl: z.string().optional(),
  liveUrl: z.string().optional(),
  demoType: z
    .union([z.literal(""), z.enum(["embed", "external", "video"])])
    .optional(),
  featured: z.boolean().optional(),
  images: z.array(z.string()).default([]),
});

type FormValues = z.infer<typeof schema>;

type Props = {
  project?: Project | null;
  onClose: () => void;
};

export function ProjectForm({ project, onClose }: Props) {
  const db = getFirebaseDb();
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    formState: { isSubmitting, errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: project
      ? {
          ...project,
          tech: project.tech.join(", "),
          tags: project.tags.join(", "),
          images: project.images,
        }
      : { images: [] },
  });

  useEffect(() => {
    if (project) {
      reset({
        ...project,
        tech: project.tech.join(", "),
        tags: project.tags.join(", "),
        images: project.images,
      });
    } else {
      reset({ images: [] });
    }
  }, [project, reset]);
  const imageList =
    useWatch({
      control,
      name: "images",
    }) ?? [];

  const onSubmit = async (values: FormValues) => {
    const payload = {
      title: values.title,
      slug: project ? project.slug : values.slug || slugify(values.title),
      summary: values.summary,
      description: values.description,
      tech: values.tech
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      tags: values.tags
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      year: values.year,
      repoUrl: values.repoUrl,
      liveUrl: values.liveUrl,
      demoType: values.demoType || undefined,
      featured: values.featured ?? false,
      images: values.images,
      updatedAt: serverTimestamp(),
      createdAt: project?.createdAt ?? serverTimestamp(),
    };

    if (project) {
      await setDoc(doc(db, "projects", project.id), payload, { merge: true });
    } else {
      await addDoc(collection(db, "projects"), payload);
    }
    onClose();
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <Input placeholder="Title" {...register("title")} />
      {!project && (
        <Input
          placeholder="Slug"
          {...register("slug")}
          onBlur={(event) =>
            setValue(
              "slug",
              slugify(event.currentTarget.value || getValues("title")),
            )
          }
        />
      )}
      <Textarea placeholder="Summary" {...register("summary")} />
      <Textarea
        placeholder="Description (markdown supported)"
        {...register("description")}
      />
      <Input placeholder="Tech (comma separated)" {...register("tech")} />
      <Input placeholder="Tags (comma separated)" {...register("tags")} />
      <Input type="number" placeholder="Year" {...register("year")} />
      <Input placeholder="Repo URL" {...register("repoUrl")} />
      <Input placeholder="Live URL" {...register("liveUrl")} />
      <select
        className="w-full rounded-lg border border-slate-200 p-2 dark:border-slate-700"
        {...register("demoType")}
      >
        <option value="">Demo type</option>
        <option value="embed">Embed</option>
        <option value="external">External</option>
        <option value="video">Video</option>
      </select>
      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <input type="checkbox" {...register("featured")} />
        Featured project
      </label>
      <ImageUploader
        value={imageList}
        onChange={(urls) => {
          setValue("images", urls);
        }}
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Saving..." : "Save project"}
      </Button>
      {Object.values(errors).length > 0 && (
        <p className="text-sm text-red-500">Fix validation errors above.</p>
      )}
    </form>
  );
}
