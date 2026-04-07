import axios from "axios";
import { useAuthStore } from "../stores/authStore";

export const refreshToken = async () => {
    try {
        const { refreshToken, setAccessToken, setRefreshToken } = useAuthStore.getState();

        const res = await axios.post(
            "https://dummyjson.com/auth/refresh",
            {
                refreshToken,
                expiresInMins: 1, // optional
            },
            {
                headers: {
                    "Content-Type": "application/json"
                },
            }
        );

        const newAccessToken = res.data.accessToken;
        const newRefreshToken = res.data.refreshToken

        setAccessToken(newAccessToken)
        setRefreshToken(newRefreshToken)

        return newAccessToken;
    } catch (error) {
        throw error;
    }
};