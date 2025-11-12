"use client";

import { useEffect, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
} from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import { Testimonial } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function TestimonialsTable() {
  const db = getFirebaseDb();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    role: "",
    company: "",
    quote: "",
  });

  useEffect(() => {
    const q = query(
      collection(db, "testimonials"),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setTestimonials(
        snapshot.docs.map(
          (docSnap) => ({ id: docSnap.id, ...docSnap.data() }) as Testimonial,
        ),
      );
    });
    return () => unsub();
  }, [db]);

  const saveTestimonial = async () => {
    const id = form.id || crypto.randomUUID();
    await setDoc(
      doc(db, "testimonials", id),
      {
        name: form.name,
        role: form.role,
        company: form.company,
        quote: form.quote,
        createdAt: new Date(),
      },
      { merge: true },
    );
    setForm({ id: "", name: "", role: "", company: "", quote: "" });
  };

  const editTestimonial = (testimonial: Testimonial) => {
    setForm({
      id: testimonial.id,
      name: testimonial.name,
      role: testimonial.role,
      company: testimonial.company ?? "",
      quote: testimonial.quote,
    });
  };

  const deleteTestimonial = async (id: string) => {
    await deleteDoc(doc(db, "testimonials", id));
  };

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
        <h2 className="text-xl font-semibold">Testimonials</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Input
            placeholder="Name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
          <Input
            placeholder="Role"
            value={form.role}
            onChange={(event) => setForm({ ...form, role: event.target.value })}
          />
          <Input
            placeholder="Company"
            value={form.company}
            onChange={(event) =>
              setForm({ ...form, company: event.target.value })
            }
          />
          <Textarea
            placeholder="Quote"
            value={form.quote}
            onChange={(event) =>
              setForm({ ...form, quote: event.target.value })
            }
          />
        </div>
        <Button className="mt-4" onClick={saveTestimonial}>
          {form.id ? "Update testimonial" : "Add testimonial"}
        </Button>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-100 text-sm dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-900/40">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Name</th>
              <th className="px-4 py-3 text-left font-medium">Quote</th>
              <th className="px-4 py-3 text-left font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {testimonials.map((testimonial) => (
              <tr key={testimonial.id}>
                <td className="px-4 py-3">{testimonial.name}</td>
                <td className="px-4 py-3">{testimonial.quote}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => editTestimonial(testimonial)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteTestimonial(testimonial.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
