import { languages } from "../../locales/i18n"
import { useTranslation } from "react-i18next"
import { useLangStore } from "../../stores/langStore"

const SelectLanguage = () => {
    const { selectLanguage, language } = useLangStore()
    const { i18n } = useTranslation()

    function handleLanguageChange(e) {
        selectLanguage(e.target.value)
        i18n.changeLanguage(e.target.value)
    }

    return (
        <select defaultValue={language} onChange={handleLanguageChange}>
            {
                languages.map(language => <option value={language.value}>{language.title}</option>)
            }
        </select>
    )
}

export default SelectLanguage