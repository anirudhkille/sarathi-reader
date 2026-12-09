"use client";

import { Focus, Gauge, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export function RecitationToolbar({
  playing,
  speed,
  current,
  total,
  readCount,
  recitation,
  onToggle,
  onSpeedChange,
  onRecitationChange,
}: {
  playing: boolean;
  speed: number;
  current: number;
  total: number;
  readCount: number;
  recitation: boolean;
  onToggle: () => void;
  onSpeedChange: (value: number) => void;
  onRecitationChange: () => void;
}) {
  return (
    <div className="border-border bg-background sticky top-[var(--header-height)] z-30 border-y">
      <div className="mx-auto flex max-w-[42.5rem] flex-wrap items-center gap-x-3 gap-y-2 px-6 py-3">
        <Button type="button" size="sm" className="gap-2" onClick={onToggle} aria-pressed={playing}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          {playing ? "Pause" : "Recite"}
        </Button>
        <div className="text-muted-foreground flex items-center gap-3 text-[11px]">
          <span className="tabular-nums">
            {String(current + 1).padStart(2, "0")} / {total}
          </span>
          <span className="hidden sm:inline">{readCount} read</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Gauge className="text-muted-foreground size-3.5" />
          <Slider
            value={[speed]}
            min={10}
            max={72}
            step={2}
            onValueChange={([value]) => onSpeedChange(value ?? 24)}
            className="w-20 sm:w-28"
            aria-label="Auto-scroll speed"
          />
          <Button
            type="button"
            variant={recitation ? "secondary" : "ghost"}
            size="sm"
            onClick={onRecitationChange}
            aria-pressed={recitation}
            className="gap-1.5"
          >
            <Focus className="size-3.5" />
            <span className="hidden sm:inline">Recitation mode</span>
            <span className="sm:hidden">Focus</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
