"use client";

import { X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export function ContentsSheetDialog({
  open,
  onOpenChange,
  scripture,
  onNavigate,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  scripture: string;
  onNavigate: () => void;
  children: React.ReactNode;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="w-[84%] overflow-y-auto p-0 sm:max-w-sm"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) onNavigate();
        }}
      >
        <SheetHeader className="flex flex-row items-center justify-between border-b px-6 py-4 text-left">
          <SheetTitle className="font-serif text-lg">Navigate</SheetTitle>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-md p-1.5"
            aria-label="Close contents"
          >
            <X className="size-4" />
          </button>
        </SheetHeader>
        <div className="p-6" data-scripture={scripture}>
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
}
