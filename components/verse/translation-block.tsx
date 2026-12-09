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
      <div className="bg-card rounded-xl border border-dashed px-6 py-6">
        <p className="text-foreground font-serif text-sm">
          This text is presented in its original language.
        </p>
        <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
          A translation for {reference} is not available in this dataset. You can still read the
          original, bookmark it, and add a note.
        </p>
      </div>
    );
  }

  const translator = translation.language ? getTranslator(slug, translation.language) : undefined;

  return (
    <>
      <p className="whitespace-pre-line">{translation.text}</p>
      <div className="text-muted-foreground mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[11px]">
        <Languages className="size-3.5" strokeWidth={1.75} />
        {translation.fallback ? (
          <span className="text-foreground">
            {requestedLanguage === "hi" ? "Hindi" : "English"} translation unavailable; showing{" "}
            {translation.language === "hi" ? "Hindi" : "English"}.
          </span>
        ) : (
          <span>
            Translated by {translator?.name ?? "an anonymous translator"}
            {translator ? `, ${translator.source}` : ""}
          </span>
        )}
      </div>
    </>
  );
}
