"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MDXContent({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-indigo-600 dark:prose-invert"
    >
      {content}
    </ReactMarkdown>
  );
}
