import { Languages } from "lucide-react";
import { getTranslator } from "@/lib/translations";
import type { LanguageCode } from "@/lib/types";
import type { VerseTranslation } from "@/lib/verse";

export function TranslationBlock({
  slug,
  translation,
  requestedLanguage,
  reference,
}: {
  slug: string;
  translation: VerseTranslation;
  requestedLanguage: LanguageCode;
  reference: string;
}) {
  if (!translation.text) {
    return (
      <div className="bg-card/60 rounded-xl border border-dashed px-5 py-6">
        <p className="text-foreground font-serif text-sm">
          This text is presented in its original language.
        </p>
        <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
          A translation for {reference} is not available in this dataset yet. You can still read the
          original, bookmark it, and make notes.
        </p>
      </div>
    );
  }

  const translator = translation.language ? getTranslator(slug, translation.language) : undefined;

  return (
    <>
      <p className="whitespace-pre-line">{translation.text}</p>
      <div className="text-muted-foreground mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[11px]">
        <Languages className="size-3.5" strokeWidth={1.75} />
        {translation.fallback ? (
          <span className="text-accent-foreground/80">
            {requestedLanguage === "hi" ? "हिन्दी" : "English"} translation unavailable — showing{" "}
            {translation.language === "hi" ? "Hindi" : "English"}.
          </span>
        ) : (
          <span>Translated by {translator?.name ?? "an anonymous translator"}</span>
        )}
        {!translation.fallback && translator ? (
          <span className="text-muted-foreground/60">· {translator.source}</span>
        ) : null}
      </div>
    </>
  );
}
