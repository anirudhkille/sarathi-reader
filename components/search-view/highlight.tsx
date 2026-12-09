import * as React from "react";

function highlightTerms(query: string) {
  const clean = query.trim();
  if (!clean) return [];
  return Array.from(new Set(clean.split(/\s+/).filter((term) => term.length > 1)));
}

export function Highlight({ text, query }: { text: string; query: string }) {
  const terms = highlightTerms(query);
  if (terms.length === 0) return <>{text}</>;

  const escaped = terms
    .sort((a, b) => b.length - a.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <mark key={`${part}-${index}`} className="bg-accent/35 rounded-[2px] px-0.5 text-inherit">
            {part}
          </mark>
        ) : (
          <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}
