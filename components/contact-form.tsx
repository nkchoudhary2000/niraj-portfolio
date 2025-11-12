"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(20),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const isClient = typeof window !== "undefined";
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const db = isClient ? getFirebaseDb() : null;

  const onSubmit = async (values: ContactValues) => {
    try {
      setStatus("idle");
      await addDoc(collection(db!, "contacts"), {
        ...values,
        read: false,
        createdAt: serverTimestamp(),
      });
      setStatus("success");
      reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (!isClient || !db) {
    return null;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Name
        </label>
        <Input placeholder="Your name" {...register("name")} />
        {errors.name && (
          <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Email
        </label>
        <Input
          type="email"
          placeholder="you@example.com"
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Message
        </label>
        <Textarea
          placeholder="Tell me about the project..."
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
        )}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Sending..." : "Send message"}
      </Button>
      {status === "success" && (
        <p className="text-sm text-green-600">
          Message received. I will respond shortly.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-500">
          Something went wrong. Please email me directly at hello@example.com.
        </p>
      )}
    </form>
  );
}
