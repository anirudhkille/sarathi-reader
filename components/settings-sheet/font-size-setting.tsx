import { BookOpenText } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { DEFAULT_SETTINGS } from "@/lib/storage";

export function FontSizeSetting({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <section aria-labelledby="settings-font">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 id="settings-font" className="settings-heading">
          <BookOpenText className="size-4" strokeWidth={1.75} />
          Reading size
        </h3>
        <span className="text-muted-foreground font-mono text-xs tabular-nums">{value}px</span>
      </div>
      <Slider
        value={[value]}
        min={14}
        max={24}
        step={1}
        onValueChange={([next]) => onChange(next ?? DEFAULT_SETTINGS.fontSize)}
        aria-label="Reading font size"
      />
      <div className="text-muted-foreground mt-2 flex justify-between text-[11px]">
        <span>Small</span>
        <span>Large</span>
      </div>
    </section>
  );
}
