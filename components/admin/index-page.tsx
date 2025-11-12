"use client";

import { useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { ProjectsTable } from "./projects-table";
import { TestimonialsTable } from "./testimonials-table";
import { SettingsForm } from "./settings-form";
import { ContactsTable } from "./contacts-table";

const tabs = [
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Testimonials" },
  { id: "settings", label: "Settings" },
  { id: "contacts", label: "Contacts" },
];

export function AdminIndexPage() {
  const isClient = typeof window !== "undefined";
  const auth = isClient ? getFirebaseAuth() : null;
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  useEffect(() => {
    if (!isClient || !auth) {
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const tokenResult = await currentUser.getIdTokenResult(true);
        const adminClaim = Boolean(tokenResult.claims.admin);
        setIsAdmin(adminClaim);
        document.cookie = adminClaim
          ? "adminSession=1; path=/; max-age=3600"
          : "adminSession=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      } else {
        setIsAdmin(false);
        document.cookie =
          "adminSession=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth, isClient]);

  if (!isClient || !auth) {
    return null;
  }

  const signIn = async () => {
    if (!auth) return;
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signOutUser = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  if (loading) {
    return <p>Loading admin portal...</p>;
  }

  if (!user) {
    return (
      <div className="space-y-4 rounded-3xl border border-slate-200 bg-white/90 p-10 text-center dark:border-slate-800 dark:bg-slate-900/70">
        <p className="text-lg font-semibold">Sign in to manage content</p>
        <Button onClick={signIn}>Continue with Google</Button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="space-y-4 rounded-3xl border border-rose-200 bg-rose-50 p-10 text-center text-rose-900 dark:border-rose-800 dark:bg-rose-950/40">
        <p className="text-lg font-semibold">Not authorized</p>
        <p className="text-sm">
          Ask the site owner to grant you an admin claim.
        </p>
        <Button variant="ghost" onClick={signOutUser}>
          Sign out
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Signed in as</p>
          <p className="font-semibold">{user.email}</p>
        </div>
        <Button variant="ghost" onClick={signOutUser}>
          Sign out
        </Button>
      </div>
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              activeTab === tab.id
                ? "bg-indigo-600 text-white"
                : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "projects" && <ProjectsTable />}
      {activeTab === "testimonials" && <TestimonialsTable />}
      {activeTab === "settings" && <SettingsForm />}
      {activeTab === "contacts" && <ContactsTable />}
    </div>
  );
}
