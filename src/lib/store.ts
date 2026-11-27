import { useCallback, useEffect, useState } from "react";
import { seedAnnouncements, type Announcement } from "./data";

export type WaterReport = { id: string; pointId: string; issue: string; description: string; createdAt: string; resolved: boolean };

function useLocal<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    const raw = localStorage.getItem(key);
    if (raw) {
      try { setValue(JSON.parse(raw) as T); } catch { /* ignore corrupt */ }
    } else {
      localStorage.setItem(key, JSON.stringify(initial));
    }
    const on = (e: Event) => {
      if ((e as CustomEvent<string>).detail === key) {
        const r = localStorage.getItem(key);
        if (r) setValue(JSON.parse(r) as T);
      }
    };
    window.addEventListener("cc-store", on);
    return () => window.removeEventListener("cc-store", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const update = useCallback(
    (fn: (prev: T) => T) => {
      const raw = localStorage.getItem(key);
      const prev = raw ? (JSON.parse(raw) as T) : initial;
      const next = fn(prev);
      localStorage.setItem(key, JSON.stringify(next));
      setValue(next);
      window.dispatchEvent(new CustomEvent("cc-store", { detail: key }));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );
  return [value, update] as const;
}

export const newId = () => Math.random().toString(36).slice(2, 10);

export const useAnnouncements = () => useLocal<Announcement[]>("cc-announcements", seedAnnouncements);
export const useWaterReports = () => useLocal<WaterReport[]>("cc-water-reports", []);
export const useSaved = () => useLocal<string[]>("cc-saved", []);

// Blocks phone-number-like or long ID-like digit runs so no sensitive data is stored.
export const containsPersonalNumber = (s: string) => /\d[\d\s-]{6,}\d/.test(s);
