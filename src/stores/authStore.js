import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
    persist(
        (set) => ({
            accessToken: '',
            refreshToken: '',
            setAccessToken: (token) => set(() => ({ accessToken: token })),
            setRefreshToken: (token) => set(() => ({ refreshToken: token })),
            clearTokens: () => set(() => ({ accessToken: '', refreshToken: '' }))
        }), { name: "auth" }
    )
)