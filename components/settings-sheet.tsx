"use client";

import * as React from "react";
import { Languages, RotateCcw, Settings2, SunMedium, AudioLines, BookOpenText } from "lucide-react";
import { useTheme } from "next-themes";
import { useReaderSettings } from "@/components/settings-provider";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { DEFAULT_SETTINGS } from "@/lib/storage";
import { useMounted } from "@/lib/hooks";

function SettingRow({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p className="text-sm font-medium">{title}</p>
        {description ? (
          <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">{description}</p>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export function SettingsSheet() {
  const { settings, updateSettings } = useReaderSettings();
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const activeTheme = mounted ? (theme ?? "light") : "light";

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
          <section aria-labelledby="settings-theme">
            <h3
              id="settings-theme"
              className="text-muted-foreground mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase"
            >
              <SunMedium className="size-4" strokeWidth={1.75} />
              Theme
            </h3>
            <ToggleGroup
              type="single"
              value={activeTheme}
              onValueChange={(value) => value && setTheme(value)}
              variant="outline"
              className="grid w-full grid-cols-3"
              aria-label="Color theme"
            >
              <ToggleGroupItem
                value="light"
                className="data-[state=on]:border-primary data-[state=on]:bg-primary/10"
              >
                Light
              </ToggleGroupItem>
              <ToggleGroupItem
                value="sepia"
                className="data-[state=on]:border-primary data-[state=on]:bg-primary/10"
              >
                Sepia
              </ToggleGroupItem>
              <ToggleGroupItem
                value="dark"
                className="data-[state=on]:border-primary data-[state=on]:bg-primary/10"
              >
                Dark
              </ToggleGroupItem>
            </ToggleGroup>
          </section>

          <section aria-labelledby="settings-font">
            <div className="mb-3 flex items-baseline justify-between">
              <h3
                id="settings-font"
                className="text-muted-foreground flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase"
              >
                <BookOpenText className="size-4" strokeWidth={1.75} />
                Reading size
              </h3>
              <span className="text-muted-foreground font-mono text-xs tabular-nums">
                {settings.fontSize}px
              </span>
            </div>
            <Slider
              value={[settings.fontSize]}
              min={14}
              max={24}
              step={1}
              onValueChange={([value]) =>
                updateSettings({ fontSize: value ?? DEFAULT_SETTINGS.fontSize })
              }
              aria-label="Reading font size"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-[11px]">
              <span>Small</span>
              <span>Large</span>
            </div>
          </section>

          <section aria-labelledby="settings-content" className="divide-y rounded-xl border px-4">
            <h3 id="settings-content" className="sr-only">
              Content
            </h3>
            <SettingRow title="Show Sanskrit" description="Devotional text in its original script">
              <Switch
                checked={settings.showSanskrit}
                onCheckedChange={(checked) => updateSettings({ showSanskrit: checked })}
                aria-label="Show Sanskrit"
              />
            </SettingRow>
            <SettingRow title="Show transliteration" description="Roman script pronunciation guide">
              <Switch
                checked={settings.showTransliteration}
                onCheckedChange={(checked) => updateSettings({ showTransliteration: checked })}
                aria-label="Show transliteration"
              />
            </SettingRow>
            <SettingRow
              title="Show word meanings"
              description="Word-by-word glossary, where available"
            >
              <Switch
                checked={settings.showWordMeanings}
                onCheckedChange={(checked) => updateSettings({ showWordMeanings: checked })}
                aria-label="Show word meanings"
              />
            </SettingRow>
          </section>

          <section aria-labelledby="settings-language">
            <h3
              id="settings-language"
              className="text-muted-foreground mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase"
            >
              <Languages className="size-4" strokeWidth={1.75} />
              Translation language
            </h3>
            <ToggleGroup
              type="single"
              value={settings.language}
              onValueChange={(value) => value && updateSettings({ language: value as "en" | "hi" })}
              variant="outline"
              className="grid w-full grid-cols-2"
              aria-label="Translation language"
            >
              <ToggleGroupItem value="en">English</ToggleGroupItem>
              <ToggleGroupItem value="hi">हिन्दी</ToggleGroupItem>
            </ToggleGroup>
          </section>

          <section aria-labelledby="settings-motion">
            <h3
              id="settings-motion"
              className="text-muted-foreground mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase"
            >
              <AudioLines className="size-4" strokeWidth={1.75} />
              Gentle by default
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Animations and smooth scrolling automatically quiet down when your device asks for
              reduced motion.
            </p>
          </section>

          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => {
              updateSettings(DEFAULT_SETTINGS);
              setTheme("light");
            }}
          >
            <RotateCcw className="size-4" strokeWidth={1.75} />
            Reset reading settings
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
