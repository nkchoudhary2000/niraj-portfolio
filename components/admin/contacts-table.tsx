"use client";

import { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import { ContactMessage } from "@/lib/schema";
import { Button } from "@/components/ui/button";

export function ContactsTable() {
  const db = getFirebaseDb();
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    const q = query(collection(db, "contacts"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(
        snapshot.docs.map(
          (docSnap) =>
            ({ id: docSnap.id, ...docSnap.data() }) as ContactMessage,
        ),
      );
    });
    return () => unsub();
  }, [db]);

  const markAsRead = async (id: string) => {
    await updateDoc(doc(db, "contacts", id), { read: true });
  };

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Contact messages</h2>
      <div className="space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold">
                {message.name}{" "}
                <span className="text-slate-500">({message.email})</span>
              </p>
              {!message.read && (
                <Button size="sm" onClick={() => markAsRead(message.id)}>
                  Mark read
                </Button>
              )}
            </div>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              {message.message}
            </p>
          </div>
        ))}
        {messages.length === 0 && <p>No messages yet.</p>}
      </div>
    </section>
  );
}
