import { cn } from "@/lib/utils";
import { splitSanskrit } from "@/lib/verse";

export function VerseSanskrit({ text, language }: { text: string; language: "sa" | "awa" }) {
  const lines = splitSanskrit(text);

  return (
    <div className="mt-8 text-center sm:mt-10">
      <div lang={language} className="sanskrit-text whitespace-pre-line">
        {lines.map((line, index) => (
          <p
            key={`${line.text}-${index}`}
            className={cn(
              "mx-auto max-w-[34rem]",
              index > 0 && "mt-2",
              line.speaker && "text-muted-foreground text-[0.82em] tracking-wide",
            )}
          >
            {line.text}
          </p>
        ))}
      </div>
    </div>
  );
}
