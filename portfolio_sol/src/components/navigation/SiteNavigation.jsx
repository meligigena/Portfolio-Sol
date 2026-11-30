import { LanguageToggle } from "../../i18n/LanguageToggle";
import { useLanguage } from "../../i18n/LanguageContext";

const links = [
  { labelKey: "navPortfolio", href: "#portfolio" },
  { labelKey: "navAbout", href: "#sobre-mi" },
  { labelKey: "navContact", href: "#contacto" },
];

export function SiteNavigation() {
  const { t } = useLanguage();

  return (
    <nav className="site-nav" aria-label={t("mainNavigation")}>
      <a className="site-nav__mark" href="#inicio" aria-label={t("goHome")}>
        SF
      </a>
      <div className="site-nav__actions">
        <ul className="site-nav__links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{t(link.labelKey)}</a>
            </li>
          ))}
        </ul>
        <LanguageToggle className="site-nav__language" />
      </div>
    </nav>
  );
}
