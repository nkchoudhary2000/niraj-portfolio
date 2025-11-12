"use client";

import { useState } from "react";
import { getFirebaseStorage } from "@/lib/firebase";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { Button } from "@/components/ui/button";

type Props = {
  value: string[];
  onChange: (value: string[]) => void;
};

export function ImageUploader({ value, onChange }: Props) {
  const storage = getFirebaseStorage();
  const [progress, setProgress] = useState<number | null>(null);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const storageRef = ref(storage, `projects/${Date.now()}-${file.name}`);
    const task = uploadBytesResumable(storageRef, file);
    task.on("state_changed", (snapshot) => {
      setProgress(
        Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100),
      );
    });
    await task;
    const url = await getDownloadURL(task.snapshot.ref);
    onChange([...value, url]);
    setProgress(null);
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <input type="file" onChange={handleUpload} />
        {progress !== null && (
          <p className="text-sm text-slate-500">{progress}%</p>
        )}
      </div>
      <ul className="space-y-1 text-sm">
        {value.map((url) => (
          <li
            key={url}
            className="flex items-center justify-between gap-2 rounded-lg bg-slate-100 px-3 py-1 text-slate-700"
          >
            <span className="truncate">{url}</span>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => onChange(value.filter((item) => item !== url))}
            >
              Remove
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
