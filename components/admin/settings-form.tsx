"use client";

import { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import { Settings } from "@/lib/schema";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const defaultSettings: Settings = {
  heroTitle: "Python Developer",
  heroSubtitle:
    "I build fast, reliable Python backends and data-driven web apps.",
  primaryCTA: "View selected work",
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  ogImage: "",
};

export function SettingsForm() {
  const db = getFirebaseDb();
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const snapshot = await getDoc(doc(db, "settings", "default"));
      if (snapshot.exists()) {
        setSettings(snapshot.data() as Settings);
      }
      setLoading(false);
    };
    load();
  }, [db]);

  const save = async () => {
    await setDoc(doc(db, "settings", "default"), settings, { merge: true });
  };

  if (loading) {
    return <p>Loading settings...</p>;
  }

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
      <h2 className="text-xl font-semibold">Site settings</h2>
      <Input
        placeholder="Hero title"
        value={settings.heroTitle}
        onChange={(event) =>
          setSettings({ ...settings, heroTitle: event.target.value })
        }
      />
      <Textarea
        placeholder="Hero subtitle"
        value={settings.heroSubtitle}
        onChange={(event) =>
          setSettings({ ...settings, heroSubtitle: event.target.value })
        }
      />
      <Input
        placeholder="Primary CTA"
        value={settings.primaryCTA}
        onChange={(event) =>
          setSettings({ ...settings, primaryCTA: event.target.value })
        }
      />
      <Input
        placeholder="GitHub"
        value={settings.socialLinks.github}
        onChange={(event) =>
          setSettings({
            ...settings,
            socialLinks: {
              ...settings.socialLinks,
              github: event.target.value,
            },
          })
        }
      />
      <Input
        placeholder="LinkedIn"
        value={settings.socialLinks.linkedin}
        onChange={(event) =>
          setSettings({
            ...settings,
            socialLinks: {
              ...settings.socialLinks,
              linkedin: event.target.value,
            },
          })
        }
      />
      <Input
        placeholder="Twitter"
        value={settings.socialLinks.twitter}
        onChange={(event) =>
          setSettings({
            ...settings,
            socialLinks: {
              ...settings.socialLinks,
              twitter: event.target.value,
            },
          })
        }
      />
      <Input
        placeholder="OG Image"
        value={settings.ogImage ?? ""}
        onChange={(event) =>
          setSettings({ ...settings, ogImage: event.target.value })
        }
      />
      <Button onClick={save}>Save settings</Button>
    </section>
  );
}
