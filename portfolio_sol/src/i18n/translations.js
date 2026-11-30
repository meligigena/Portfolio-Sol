export const LANGUAGES = ["es", "en"];
export const DEFAULT_LANGUAGE = "es";

export const uiText = {
  es: {
    skipToContent: "Saltar al contenido",
    mainNavigation: "Navegación principal",
    goHome: "Ir al inicio",
    navPortfolio: "Portfolio",
    navAbout: "Sobre mí",
    navContact: "Contacto",
    languageToggleLabel: "Cambiar idioma a inglés",
    viewProjects: "Ver proyectos",
    portfolioKicker: "SELECCIÓN DE TRABAJOS",
    portfolioTitle: "MIS TRABAJOS",
    portfolioInstruction: "SCROLL PARA EXPLORAR",
    aboutTitle: "Sobre mí",
    aboutProfile: "PERFIL / EXPERIENCIA",
    graphicDesign: "DISEÑO GRÁFICO",
    videoEditing: "EDICIÓN DE VIDEO",
    keySkills: "Habilidades clave",
    technicalSkills: "Habilidades técnicas",
    languages: "Idiomas",
    contactTitle: "Contacto",
    contactIntro: "DISEÑO GRÁFICO / EDICIÓN DE VIDEO",
    whatsapp: "Escribir por Whatsapp",
    creditPrefix: "Diseño y desarrollo web por",
    projectNavigation: "Navegación del proyecto",
    backToPortfolio: "Volver al portfolio",
    comingSoon: "Próximamente",
    otherProjects: "Otros proyectos",
    previousClient: "Cliente anterior",
    nextClient: "Cliente siguiente",
    editionsOf: (name) => `Ediciones de ${name}`,
    loadingProject: "Cargando proyecto…",
    notFoundTitle: "Página no encontrada",
    notFoundBack: "Volver a Portfolio",
    soundOn: "Activar sonido",
    soundOff: "Desactivar sonido",
    carouselCaption: "CARRUSEL",
    pendingAsset: "ASSET PENDIENTE",
  },
  en: {
    skipToContent: "Skip to content",
    mainNavigation: "Main navigation",
    goHome: "Go to home",
    navPortfolio: "Portfolio",
    navAbout: "About me",
    navContact: "Contact",
    languageToggleLabel: "Switch language to Spanish",
    viewProjects: "View projects",
    portfolioKicker: "SELECTED WORK",
    portfolioTitle: "MY WORK",
    portfolioInstruction: "SCROLL TO EXPLORE",
    aboutTitle: "About me",
    aboutProfile: "PROFILE / EXPERIENCE",
    graphicDesign: "GRAPHIC DESIGN",
    videoEditing: "VIDEO EDITING",
    keySkills: "Key skills",
    technicalSkills: "Technical skills",
    languages: "Languages",
    contactTitle: "Contact",
    contactIntro: "GRAPHIC DESIGN / VIDEO EDITING",
    whatsapp: "Message on WhatsApp",
    creditPrefix: "Web design and development by",
    projectNavigation: "Project navigation",
    backToPortfolio: "Back to portfolio",
    comingSoon: "Coming soon",
    otherProjects: "Other projects",
    previousClient: "Previous client",
    nextClient: "Next client",
    editionsOf: (name) => `${name} editions`,
    loadingProject: "Loading project…",
    notFoundTitle: "Page not found",
    notFoundBack: "Back to Portfolio",
    soundOn: "Turn sound on",
    soundOff: "Turn sound off",
    carouselCaption: "CAROUSEL",
    pendingAsset: "PENDING ASSET",
  },
};

// English versions of content that is stored in Spanish (Supabase / local data).
// Unknown strings fall back to the original text.
const contentToEnglish = {
  // Sobre mí
  "Desarrollo de piezas visuales para marcas y redes sociales, adaptadas a las necesidades estéticas y comunicacionales de cada cliente.":
    "Development of visual pieces for brands and social media, tailored to each client's aesthetic and communication needs.",
  "Conceptualización y diseño con foco en la identidad visual, asegurando coherencia, impacto y profesionalismo en cada entrega.":
    "Concept development and design focused on visual identity, ensuring consistency, impact and professionalism in every delivery.",
  "Edición creativa y narrativa de contenido audiovisual para plataformas digitales, con especial atención al ritmo, estilo y mensaje.":
    "Creative, narrative-driven editing of audiovisual content for digital platforms, with special attention to pacing, style and message.",
  "Adaptación de videos a distintos formatos y objetivos (reels, TikToks, presentaciones, contenido institucional), maximizando el engagement y la calidad visual.":
    "Adapting videos to different formats and goals (reels, TikToks, presentations, corporate content), maximizing engagement and visual quality.",
  "Comunicación visual clara y efectiva": "Clear and effective visual communication",
  "Creatividad y pensamiento conceptual": "Creativity and conceptual thinking",
  "Capacidad de adaptación a diferentes estilos y marcas":
    "Ability to adapt to different styles and brands",
  "Resolución ágil y proactiva de problemas": "Agile and proactive problem solving",
  "Inglés C1 — Cambridge University": "English C1 — Cambridge University",
  "Portugués conversacional": "Conversational Portuguese",
  Inglés: "English",
  Portugués: "Portuguese",
  Español: "Spanish",

  // Rubros de clientes
  "Repuestos de Automotores": "Automotive Parts",
  "Venta de artículos varios": "General Merchandise",
  "Empresa de Software": "Software Company",
  "Sistemas de Seguridad": "Security Systems",
  "Eventos/Entretenimiento": "Events/Entertainment",
  Estética: "Beauty & Aesthetics",
  Ciberseguridad: "Cybersecurity",
  Restobar: "Restobar",

  // Títulos de secciones
  Carruseles: "Carousels",
  "Catálogos": "Catalogs",
  "Creación de marca": "Brand Creation",
  "REDES SOCIALES": "SOCIAL MEDIA",
  "Redes sociales": "Social media",
  Banners: "Banners",
  Catálogo: "Catalog",
  Carrusel: "Carousel",
  Historias: "Stories",
  Videos: "Videos",
};

const normalizedContentToEnglish = new Map(
  Object.entries(contentToEnglish).map(([spanish, english]) => [
    normalizeKey(spanish),
    english,
  ]),
);

function normalizeKey(text) {
  return text.trim().replace(/\s+/g, " ").toLocaleLowerCase("es");
}

const patternsToEnglish = [
  [/^Edición\s+(.+)$/i, "Edition $1"],
  [/^Catálogo\s+(.+)$/i, "Catalog $1"],
  [/^Carrusel\s+(.+)$/i, "Carousel $1"],
];

export function translateContent(text, language) {
  if (language !== "en" || typeof text !== "string") return text;

  const exact = normalizedContentToEnglish.get(normalizeKey(text));
  if (exact) return exact;

  const trimmed = text.trim();
  for (const [pattern, replacement] of patternsToEnglish) {
    if (pattern.test(trimmed)) return trimmed.replace(pattern, replacement);
  }

  return text;
}
