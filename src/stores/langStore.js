import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useLangStore = create(
    persist(
        (set) => ({
            language: 'az',
            selectLanguage: (lang) => set(() => ({ language: lang }))
        }), { name: "language" }
    )
)