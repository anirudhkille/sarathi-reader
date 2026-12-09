"use client";

import * as React from "react";
import { DEFAULT_SETTINGS, readSettings, subscribeToStorage, writeSettings } from "@/lib/storage";
import type { ReaderSettings } from "@/lib/types";

interface SettingsContextValue {
  settings: ReaderSettings;
  updateSettings: (patch: Partial<ReaderSettings>) => void;
  hydrated: boolean;
}

const SettingsContext = React.createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = React.useState<ReaderSettings>(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = React.useState(false);
  const settingsRef = React.useRef(settings);

  React.useEffect(() => {
    const sync = () => {
      const next = readSettings();
      settingsRef.current = next;
      setSettings(next);
      setHydrated(true);
    };
    sync();
    return subscribeToStorage(sync);
  }, []);

  React.useEffect(() => {
    document.documentElement.style.setProperty("--reading-size", `${settings.fontSize}px`);
  }, [settings.fontSize]);

  const updateSettings = React.useCallback((patch: Partial<ReaderSettings>) => {
    const next = { ...settingsRef.current, ...patch };
    settingsRef.current = next;
    setSettings(next);
    writeSettings(next);
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, hydrated }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useReaderSettings() {
  const context = React.useContext(SettingsContext);
  if (!context) {
    throw new Error("useReaderSettings must be used inside SettingsProvider");
  }
  return context;
}
