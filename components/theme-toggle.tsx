"use client";

import * as React from "react";
import { Moon, Sunset, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useMounted } from "@/lib/hooks";

const order = ["light", "sepia", "dark"] as const;
type ThemeName = (typeof order)[number];

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const current = (theme && order.includes(theme as ThemeName) ? theme : resolvedTheme) as
    ThemeName | undefined;

  const nextTheme = React.useCallback(() => {
    const index = current ? order.indexOf(current) : 0;
    setTheme(order[(index + 1) % order.length]);
  }, [current, setTheme]);

  const active = mounted ? (current ?? "light") : "light";
  const label = `Switch theme (currently ${active})`;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={nextTheme}
      aria-label={label}
      title={label}
    >
      {active === "dark" ? (
        <Moon className="size-[18px]" strokeWidth={1.75} />
      ) : active === "sepia" ? (
        <Sunset className="size-[18px]" strokeWidth={1.75} />
      ) : (
        <Sun className="size-[18px]" strokeWidth={1.75} />
      )}
    </Button>
  );
}
