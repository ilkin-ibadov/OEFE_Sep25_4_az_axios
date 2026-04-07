import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useThemeStore = create(
    persist(
        (set) => ({
            isDarkmodeOn: false,
            toggleDarkmode: () => set((state) => ({ isDarkmodeOn: !state.isDarkmodeOn }))
        }), { name: "theme" }
    )
)