"use client";

import type { ReactNode } from "react";
import { LibraryBig } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function MobileNavDialog({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-[88%] overflow-y-auto p-0 sm:max-w-sm">
        <SheetHeader className="border-b px-6 py-6 text-left">
          <SheetTitle className="flex items-center gap-2 font-serif text-xl">
            <LibraryBig className="text-accent size-4" />
            Library
          </SheetTitle>
          <SheetDescription>All four texts.</SheetDescription>
        </SheetHeader>
        <div className="p-6">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
