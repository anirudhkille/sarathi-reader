import { Languages } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { LanguageCode } from "@/lib/types";

export function LanguageSetting({
  value,
  onChange,
}: {
  value: LanguageCode;
  onChange: (value: LanguageCode) => void;
}) {
  return (
    <section aria-labelledby="settings-language">
      <h3 id="settings-language" className="settings-heading">
        <Languages className="size-4" strokeWidth={1.75} />
        Translation language
      </h3>
      <ToggleGroup
        type="single"
        value={value}
        onValueChange={(next) => next && onChange(next as LanguageCode)}
        variant="outline"
        className="grid w-full grid-cols-2"
        aria-label="Translation language"
      >
        <ToggleGroupItem value="en">English</ToggleGroupItem>
        <ToggleGroupItem value="hi">हिन्दी</ToggleGroupItem>
      </ToggleGroup>
    </section>
  );
}
