"use client";

import { RotateCcw, Settings2 } from "lucide-react";
import { useTheme } from "next-themes";
import { useReaderSettings } from "@/components/settings-provider";
import { ContentSettings } from "@/components/settings-sheet/content-settings";
import { FontSizeSetting } from "@/components/settings-sheet/font-size-setting";
import { LanguageSetting } from "@/components/settings-sheet/language-setting";
import { MotionSetting } from "@/components/settings-sheet/motion-setting";
import { ThemeSetting } from "@/components/settings-sheet/theme-setting";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useMounted } from "@/lib/hooks";
import { DEFAULT_SETTINGS } from "@/lib/storage";

export function SettingsSheet() {
  const { settings, updateSettings } = useReaderSettings();
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const activeTheme = mounted ? (theme ?? "light") : "light";

  function reset() {
    updateSettings(DEFAULT_SETTINGS);
    setTheme("light");
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Reading settings"
          title="Reading settings"
        >
          <Settings2 className="size-[18px]" strokeWidth={1.75} />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto p-0 sm:max-w-md">
        <SheetHeader className="border-b px-5 py-5 text-left">
          <SheetTitle className="font-serif text-xl">Reading settings</SheetTitle>
          <p className="text-muted-foreground text-sm">
            Make the page comfortable for your eyes and attention.
          </p>
        </SheetHeader>

        <div className="space-y-7 px-5 py-6">
          <ThemeSetting value={activeTheme} onChange={setTheme} />
          <FontSizeSetting
            value={settings.fontSize}
            onChange={(fontSize) => updateSettings({ fontSize })}
          />
          <ContentSettings settings={settings} onChange={updateSettings} />
          <LanguageSetting
            value={settings.language}
            onChange={(language) => updateSettings({ language })}
          />
          <MotionSetting />
          <Button type="button" variant="outline" className="w-full" onClick={reset}>
            <RotateCcw className="size-4" strokeWidth={1.75} />
            Reset reading settings
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
