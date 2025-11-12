import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/react";
import { getSettings } from "@/lib/db";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteName = "Niraj Choudhary - Python Developer";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: siteName,
  description:
    "Python developer building fast, reliable backends and data-driven apps.",
  openGraph: {
    title: siteName,
    description:
      "Python developer building fast, reliable backends and data-driven apps.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description:
      "I build fast, reliable Python backends and data-driven web apps with FastAPI, Django, and Next.js.",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();
  return (
    <html lang="en" className={`${inter.variable} ${jetBrains.variable}`}>
      <body className="bg-slate-50 dark:bg-slate-950">
        <ThemeProvider>
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
          <Footer socialLinks={settings.socialLinks} />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
