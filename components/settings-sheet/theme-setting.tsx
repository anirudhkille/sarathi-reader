import { SunMedium } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const themes = [
  { value: "light", label: "Light" },
  { value: "sepia", label: "Sepia" },
  { value: "dark", label: "Dark" },
];

export function ThemeSetting({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <section aria-labelledby="settings-theme">
      <h3 id="settings-theme" className="settings-heading">
        <SunMedium className="size-4" strokeWidth={1.75} />
        Theme
      </h3>
      <ToggleGroup
        value={[value]}
        onValueChange={(next) => next[0] && onChange(next[0])}
        variant="outline"
        className="grid w-full grid-cols-3"
        aria-label="Color theme"
      >
        {themes.map((theme) => (
          <ToggleGroupItem
            key={theme.value}
            value={theme.value}
            className="aria-pressed:border-primary aria-pressed:bg-primary/10"
          >
            {theme.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </section>
  );
}
