/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { VerseActions } from "@/components/verse/verse-actions";

afterEach(cleanup);

function renderActions(isBookmarked = false, isRead = false) {
  const handlers = {
    onBookmark: vi.fn(),
    onCopy: vi.fn(),
    onShare: vi.fn(),
    onRead: vi.fn(),
  };
  render(<VerseActions isBookmarked={isBookmarked} isRead={isRead} {...handlers} />);
  return handlers;
}

describe("VerseActions", () => {
  it("exposes pressed state and triggers every action", () => {
    const handlers = renderActions();
    fireEvent.click(screen.getByRole("button", { name: "Bookmark" }));
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    fireEvent.click(screen.getByRole("button", { name: "Mark read" }));
    expect(handlers.onBookmark).toHaveBeenCalledOnce();
    expect(handlers.onCopy).toHaveBeenCalledOnce();
    expect(handlers.onShare).toHaveBeenCalledOnce();
    expect(handlers.onRead).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "Bookmark" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("shows the saved and read states", () => {
    renderActions(true, true);
    expect(screen.getByRole("button", { name: "Saved" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Read" })).toHaveAttribute("aria-pressed", "true");
  });
});
