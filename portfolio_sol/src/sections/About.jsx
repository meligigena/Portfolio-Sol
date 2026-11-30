import { useSectionReveal } from "../animations/useSectionReveal";
import { NetworkTitle } from "../components/typography/NetworkTitle";
import { usePortfolioData } from "../data/PortfolioDataContext";
import { useLanguage } from "../i18n/LanguageContext";

function Language({ value }) {
  const { tc } = useLanguage();
  const translatedValue = tc(value);
  const [label, ...detailParts] = translatedValue.split(" — ");
  const detail = detailParts.join(" — ");

  return (
    <p>
      {label}
      {detail && <span> — {detail}</span>}
    </p>
  );
}

export function About({ content: contentProp }) {
  const sectionRef = useSectionReveal();
  const { aboutContent, aboutStatus } = usePortfolioData();
  const { t, tc } = useLanguage();
  const content = contentProp ?? aboutContent;
  const graphicDesign = content?.graphicDesign ?? [];
  const videoEditing = content?.videoEditing ?? [];
  const keySkills = content?.keySkills ?? [];
  const technicalSkills = content?.technicalSkills ?? [];
  const languages = content?.languages ?? [];

  return (
    <section
      ref={sectionRef}
      className="about"
      id="sobre-mi"
      aria-labelledby="about-title"
      aria-busy={!content && aboutStatus === "loading"}
    >
      <header className="about__header" data-reveal>
        <span className="about__divider" data-section-divider aria-hidden="true" />
        <NetworkTitle id="about-title" text={t("aboutTitle")} />
        <p>{t("aboutProfile")}</p>
      </header>

      <div className="about__lead">
        <figure className="about__portrait" data-reveal>
          <img
            className="about__portrait-image"
            src="/fotografia_personal.jpeg"
            alt="Sol Fanara"
            width="2208"
            height="1242"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="about__services">
          <article data-reveal>
            <p className="about__label">{t("graphicDesign")}</p>
            <span className="about__block-divider" data-block-divider aria-hidden="true" />
            {graphicDesign.map((paragraph, index) => (
              <p key={`${index}-${paragraph}`}>{tc(paragraph)}</p>
            ))}
          </article>

          <article data-reveal>
            <p className="about__label">{t("videoEditing")}</p>
            <span className="about__block-divider" data-block-divider aria-hidden="true" />
            {videoEditing.map((paragraph, index) => (
              <p key={`${index}-${paragraph}`}>{tc(paragraph)}</p>
            ))}
          </article>
        </div>
      </div>

      <div className="about__skills">
        <article className="about__key-skills" data-reveal>
          <h3>{t("keySkills")}</h3>
          <span className="about__block-divider" data-block-divider aria-hidden="true" />
          <ul>
            {keySkills.map((skill, index) => (
              <li key={`${index}-${skill}`}>{tc(skill)}</li>
            ))}
          </ul>
        </article>

        <article className="about__technical" data-reveal>
          <h3>{t("technicalSkills")}</h3>
          <span className="about__block-divider" data-block-divider aria-hidden="true" />
          <ul>
            {technicalSkills.map((skill, index) => (
              <li key={`${index}-${skill}`}>{tc(skill)}</li>
            ))}
          </ul>
        </article>

        <article className="about__language" data-reveal>
          <h3>{t("languages")}</h3>
          <span className="about__block-divider" data-block-divider aria-hidden="true" />
          <div className="about__language-list">
            {languages.map((language, index) => (
              <Language key={`${index}-${language}`} value={language} />
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
