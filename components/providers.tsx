"use client";

import { ThemeProvider } from "next-themes";
import { SettingsProvider } from "@/components/settings-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      enableColorScheme
      disableTransitionOnChange
      themes={["light", "dark", "sepia"]}
      storageKey="sarathi:theme"
    >
      <SettingsProvider>{children}</SettingsProvider>
    </ThemeProvider>
  );
}
