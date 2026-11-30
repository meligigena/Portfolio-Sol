import { useLanguage } from "./LanguageContext";

export function LanguageToggle({ className = "" }) {
  const { language, setLanguage, t } = useLanguage();
  const nextLanguage = language === "es" ? "en" : "es";

  return (
    <button
      aria-label={t("languageToggleLabel")}
      className={["language-toggle", className].filter(Boolean).join(" ")}
      onClick={() => setLanguage(nextLanguage)}
      type="button"
    >
      <span aria-current={language === "es" ? "true" : undefined} lang="es">ES</span>
      <span aria-hidden="true">/</span>
      <span aria-current={language === "en" ? "true" : undefined} lang="en">EN</span>
    </button>
  );
}
