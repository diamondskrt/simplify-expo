import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { EThemes } from '../config';

interface ThemeStore {
  theme: EThemes;
  setTheme: (theme: EThemes) => void;
}

const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      setTheme: (theme) => set({ theme }),
      theme: EThemes.SYSTEM,
    }),
    {
      name: 'simplify-theme-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
export { useThemeStore };
