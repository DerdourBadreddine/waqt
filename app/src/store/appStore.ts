import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark";
export type Language = "en" | "fr" | "ar";

export interface DhikrRecord {
  id: string;
  name: string;
  count: number;
  timestamp: string; // ISO string for JSON serialization
  icon: string;
}

interface AppState {
  theme: Theme;
  language: Language;
  selectedWilaya: string;
  notificationsEnabled: boolean;
  prayerMethod: string;
  dhikrHistory: DhikrRecord[];

  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  setSelectedWilaya: (wilaya: string) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setPrayerMethod: (method: string) => void;

  addDhikrRecord: (record: Omit<DhikrRecord, "id">) => void;
  clearDhikrHistory: () => void;
  removeDhikrRecord: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "light",
      language: "fr",
      selectedWilaya: "Algiers",
      notificationsEnabled: true,
      prayerMethod: "ALGERIA",
      dhikrHistory: [],

      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setSelectedWilaya: (wilaya) => set({ selectedWilaya: wilaya }),
      setNotificationsEnabled: (enabled) =>
        set({ notificationsEnabled: enabled }),
      setPrayerMethod: (method) => set({ prayerMethod: method }),

      addDhikrRecord: (record) =>
        set((state) => ({
          dhikrHistory: [
            { ...record, id: Date.now().toString() },
            ...state.dhikrHistory,
          ].slice(0, 50), // Keep last 50 records
        })),

      clearDhikrHistory: () => set({ dhikrHistory: [] }),

      removeDhikrRecord: (id) =>
        set((state) => ({
          dhikrHistory: state.dhikrHistory.filter((r) => r.id !== id),
        })),
    }),
    {
      name: "waqt-app-store",
      version: 1,
    },
  ),
);
