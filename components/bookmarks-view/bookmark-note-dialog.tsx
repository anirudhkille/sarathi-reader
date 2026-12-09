"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Bookmark } from "@/lib/types";

export function BookmarkNoteDialog({
  bookmark,
  note,
  onNoteChange,
  onSave,
  onClose,
}: {
  bookmark: Bookmark | null;
  note: string;
  onNoteChange: (value: string) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog open={Boolean(bookmark)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Note on {bookmark?.reference}</DialogTitle>
          <DialogDescription>A private reflection, saved only in this browser.</DialogDescription>
        </DialogHeader>
        <textarea
          value={note}
          onChange={(event) => onNoteChange(event.target.value)}
          placeholder="What does this verse bring up for you?"
          rows={6}
          className="bg-background focus-visible:border-ring focus-visible:ring-ring/40 w-full resize-none rounded-lg border px-3 py-2.5 font-serif text-sm leading-relaxed outline-none focus-visible:ring-[3px]"
          aria-label="Bookmark note"
        />
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onSave}>Save note</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
