import { themes } from "@/constants/themes";
import { storage } from "@/utils/storage";
import { create } from "zustand";

type ThemeMode = "light" | "dark";

interface ThemeStoreProps {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
  colors: typeof themes.light;
}

export const useThemeStore = create<ThemeStoreProps>((set) => {
  const persisted = storage.getString("mode") as ThemeMode | undefined;
  const initialMode: ThemeMode = persisted ?? "light";

  return {
    mode: initialMode,
    colors: themes[initialMode],
    setMode: (mode) => {
      storage.set("mode", mode);
      set({ mode, colors: themes[mode] });
    },
    toggle: () => {
      set((state) => {
        const changedMode = state.mode === "light" ? "dark" : "light";
        storage.set("mode", changedMode);
        return { mode: changedMode, colors: themes[changedMode] };
      });
    },
  };
});
