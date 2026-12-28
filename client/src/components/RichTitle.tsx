import type { ReactNode } from "react";

/**
 * Renders an admin-editable title: each newline becomes a <br/> and text
 * wrapped in *asterisks* becomes italic (matching the site's heading style).
 * Empty text renders the fallback so sections never go blank.
 */
export default function RichTitle({ text, fallback }: { text?: string | null; fallback: string }): ReactNode {
  const clean = text?.trim() ? text.trim() : fallback;
  return clean.split("\n").map((line, li) => (
    <span key={li}>
      {li > 0 ? <br /> : null}
      {line.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
          <em key={i}>{part.slice(1, -1)}</em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  ));
}
