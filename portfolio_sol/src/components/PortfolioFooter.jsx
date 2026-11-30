import { useLanguage } from "../i18n/LanguageContext";

export function PortfolioFooter() {
  const { t } = useLanguage();

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-footer__identity">
        <span>SOL FANARA</span>
        <span>PORTFOLIO / 2026</span>
      </div>
      <div className="site-credit">
        <span className="site-credit__prefix">{t("creditPrefix")}</span>{" "}
        <a
          href="https://melinagigena.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Melina Gigena <span aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  );
}
