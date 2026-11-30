import { Outlet, ScrollRestoration } from "react-router-dom";
import { ScrollToHash } from "../components/navigation/ScrollToHash";
import { PortfolioDataProvider } from "../data/PortfolioDataContext";
import { LanguageProvider, useLanguage } from "../i18n/LanguageContext";

export function App() {
  return (
    <LanguageProvider>
      <PortfolioDataProvider>
        <SkipLink />
        <ScrollToHash />
        <Outlet />
        <ScrollRestoration />
      </PortfolioDataProvider>
    </LanguageProvider>
  );
}

function SkipLink() {
  const { t } = useLanguage();

  return (
    <a className="skip-link" href="#main-content">
      {t("skipToContent")}
    </a>
  );
}
