import { portfolioMediaUrl } from "../../lib/portfolioMedia";
import { responsiveImageProps } from "../../lib/responsiveImage";
import { useLanguage } from "../../i18n/LanguageContext";

export function ProjectMedia({ project, index, priority = false }) {
  const { t } = useLanguage();
  const ratio = `${project.width} / ${project.height}`;
  const mediaKind = project.type === "story" ? "story" : project.type === "post" ? "post" : project.type;
  const usesTypeOnlyLabel =
    Boolean(project.src) && (mediaKind === "story" || mediaKind === "post");
  const source = project.src ? portfolioMediaUrl(project.src) : null;
  const poster = project.poster ? portfolioMediaUrl(project.poster) : null;
  const imageProps = project.src
    ? responsiveImageProps(project, project.presentation === "phone"
      ? "(max-width: 48rem) 86vw, 340px"
      : "(max-width: 48rem) 92vw, 700px")
    : null;

  if (project.type === "video" && project.src) {
    return (
      <figure className="project-media" data-presentation={project.presentation}>
        <video
          controls
          poster={poster}
          preload="none"
          width={project.width}
          height={project.height}
        >
          <source src={source} />
        </video>
        <figcaption>{project.title}</figcaption>
      </figure>
    );
  }

  return (
    <figure
      className="project-media"
      data-media-kind={mediaKind}
      data-presentation={project.presentation}
    >
      {project.src ? (
        project.presentation === "phone" ? (
          <div className="project-media__phone">
            <div className="project-media__phone-screen">
              <img
                {...imageProps}
                alt={project.alt}
                width={project.width}
                height={project.height}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : undefined}
                decoding="async"
              />
            </div>
            <img
              className="project-media__phone-frame"
              src="/iphone.png"
              alt=""
              width="360"
              height="722"
              loading="lazy"
              decoding="async"
              aria-hidden="true"
            />
          </div>
        ) : (
          <img
            {...imageProps}
            alt={project.alt}
            width={project.width}
            height={project.height}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
          />
        )
      ) : (
        <div
          className="project-media__placeholder"
          style={{ aspectRatio: ratio }}
          role="img"
          aria-label={project.alt}
        >
          <span className="project-media__cross" aria-hidden="true" />
          <strong>{t("pendingAsset")}</strong>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{project.type.toUpperCase()}</span>
        </div>
      )}
      {usesTypeOnlyLabel ? (
        <figcaption>{mediaKind.toUpperCase()}</figcaption>
      ) : (
        <figcaption>
          <h2>{project.title}</h2>
          <span>{project.type}</span>
        </figcaption>
      )}
    </figure>
  );
}
