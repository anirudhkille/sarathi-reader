"use client";

import { List } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const ContentsSheetDialog = dynamic(
  () =>
    import("@/components/reader/contents-sheet-dialog").then(
      (module) => module.ContentsSheetDialog,
    ),
  { ssr: false },
);

export function ContentsSheet({
  scripture,
  children,
}: {
  scripture: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        className="w-fit gap-2 lg:hidden"
      >
        <List className="size-4" />
        Contents
      </Button>
      {open ? (
        <ContentsSheetDialog
          open={open}
          onOpenChange={setOpen}
          scripture={scripture}
          onNavigate={() => setOpen(false)}
        >
          {children}
        </ContentsSheetDialog>
      ) : null}
    </>
  );
}
