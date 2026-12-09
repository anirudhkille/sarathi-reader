"use client";

import { Settings2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const SettingsDialog = dynamic(
  () =>
    import("@/components/settings-sheet/settings-dialog").then((module) => module.SettingsDialog),
  { ssr: false },
);

export function SettingsSheet() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Reading settings"
        title="Reading settings"
        onClick={() => setOpen(true)}
      >
        <Settings2 className="size-[18px]" strokeWidth={1.75} />
      </Button>
      {open ? <SettingsDialog open={open} onOpenChange={setOpen} /> : null}
    </>
  );
}
