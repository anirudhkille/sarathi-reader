"use client";

import { Menu } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { NavLinks, type NavScripture } from "@/components/site-header/nav-links";
import { Button } from "@/components/ui/button";

const MobileNavDialog = dynamic(
  () =>
    import("@/components/site-header/mobile-nav-dialog").then((module) => module.MobileNavDialog),
  { ssr: false },
);

export function MobileNav({ scriptures }: { scriptures: NavScripture[] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="md:hidden"
        aria-label="Open chapter menu"
        onClick={() => setOpen(true)}
      >
        <Menu className="size-[18px]" strokeWidth={1.75} />
      </Button>
      {open ? (
        <MobileNavDialog open={open} onOpenChange={setOpen}>
          <NavLinks scriptures={scriptures} onNavigate={() => setOpen(false)} />
        </MobileNavDialog>
      ) : null}
    </>
  );
}
