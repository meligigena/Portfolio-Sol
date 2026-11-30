import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <main id="main-content" className="not-found">
      <p>ERROR 404</p>
      <h1>{t("notFoundTitle")}</h1>
      <Link to="/#portfolio">{t("notFoundBack")}</Link>
    </main>
  );
}
