import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en.json"
import az from "./az.json"
import ru from "./ru.json"
import { useLangStore } from "../stores/langStore";

export const languages = [
    { title: "English", value: "en" },
    { title: "Azerbaijani", value: "az" },
    { title: "Russian", value: "ru" }
]

i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: {
                translation: en
            },
            ru: {
                translation: ru
            },
            az: {
                translation: az
            }
        },
        lng: useLangStore.getState().language,
        fallbackLng: "en",

        interpolation: {
            escapeValue: false
        }
    });