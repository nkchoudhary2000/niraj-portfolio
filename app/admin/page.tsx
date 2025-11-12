"use client";

import { AdminIndexPage } from "@/components/admin/index-page";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Admin dashboard</h1>
      <AdminIndexPage />
    </div>
  );
}
