import { SettingRow } from "@/components/settings-sheet/setting-row";
import { Switch } from "@/components/ui/switch";
import type { ReaderSettings } from "@/lib/types";

export function ContentSettings({
  settings,
  onChange,
}: {
  settings: ReaderSettings;
  onChange: (patch: Partial<ReaderSettings>) => void;
}) {
  return (
    <section aria-labelledby="settings-content" className="divide-y rounded-xl border px-4">
      <h3 id="settings-content" className="sr-only">
        Content
      </h3>
      <SettingRow title="Show Sanskrit" description="Devotional text in its original script">
        <Switch
          checked={settings.showSanskrit}
          onCheckedChange={(checked) => onChange({ showSanskrit: checked })}
          aria-label="Show Sanskrit"
        />
      </SettingRow>
      <SettingRow title="Show transliteration" description="Roman script pronunciation guide">
        <Switch
          checked={settings.showTransliteration}
          onCheckedChange={(checked) => onChange({ showTransliteration: checked })}
          aria-label="Show transliteration"
        />
      </SettingRow>
      <SettingRow title="Show word meanings" description="Word-by-word glossary, where available">
        <Switch
          checked={settings.showWordMeanings}
          onCheckedChange={(checked) => onChange({ showWordMeanings: checked })}
          aria-label="Show word meanings"
        />
      </SettingRow>
    </section>
  );
}
