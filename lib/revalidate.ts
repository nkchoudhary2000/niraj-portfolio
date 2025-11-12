export async function triggerRevalidation(paths: string[]) {
  if (!paths.length) return;
  const secret = process.env.REVALIDATE_SECRET;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!secret || !siteUrl) return;

  const url = new URL("/api/revalidate", siteUrl);
  url.searchParams.set("secret", secret);

  await fetch(url.toString(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ paths }),
  });
}
