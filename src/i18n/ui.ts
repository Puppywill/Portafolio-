// Interface strings for every language. Section content (experience, projects,
// education, skills) lives next to its component as { en, es } pairs.

export const languages = { en: "English", es: "Español" } as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "en";

/** A value written once per language */
export type Localized<T = string> = Record<Lang, T>;

export function getLang(locale: string | undefined): Lang {
  return locale === "es" ? "es" : "en";
}

/** Home page URL for a language, optionally with a #section */
export function homePath(lang: Lang, hash = ""): string {
  return (lang === defaultLang ? "/" : `/${lang}/`) + hash;
}

export const ui = {
  en: {
    "meta.title": "William A. Rosado Pérez — Software Developer, IT Support & Database Support",
    "meta.description":
      "Software developer and IT & database support professional in Bayamón, PR. Full-stack apps with Node.js and SQL Server, one of them live in production.",
    "meta.ogLocale": "en_US",
    "meta.ogImageAlt": "William A. Rosado Pérez — Software Developer portfolio",

    "a11y.skip": "Skip to content",
    "a11y.mainNav": "Main",
    "a11y.language": "Language",
    "a11y.backToTop": "Back to top",
    "a11y.socialLinks": "Social links",
    "a11y.profiles": "Profiles",
    "a11y.highlights": "Highlights",
    "a11y.technologies": "Technologies",
    "a11y.techAndSkills": "Technologies and skills",
    "a11y.keyFeatures": "Key features",
    "a11y.availableBadge": "Available to work — go to contact",
    "a11y.screenshotOf": "Screenshot of",
    "a11y.enlargeScreenshot": "Enlarge screenshot of",
    "a11y.projectScreenshot": "Project screenshot",
    "a11y.close": "Close",
    "a11y.emailCopied": "Email address copied to clipboard",

    "nav.home": "Home",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "nav.education": "Education",
    "nav.menu": "Menu",

    "a11y.openMenu": "Open menu",
    "a11y.closeMenu": "Close menu",
    "a11y.roles": "Roles",
    "a11y.stackDiagram": "Diagram of the layers I work across, from interface to database and support",

    "hero.available": "Available to work",
    "hero.location": "Bayamón, Puerto Rico",
    "hero.greeting": "Hi, I'm",
    "hero.role.dev": "Software Developer",
    "hero.role.it": "IT Support",
    "hero.role.db": "Database Support",
    "hero.bio":
      "I build full-stack web and desktop applications with JavaScript, Node.js, Python, and SQL Server, including an enterprise service billing system that now runs in production. Day to day, I provide help desk and database support at Solutions by Design.",
    "hero.scroll": "Explore",
    "hero.schema.title": "One stack, end to end",
    "hero.schema.interface": "Interface",
    "hero.schema.server": "Server",
    "hero.schema.data": "Database",
    "hero.schema.support": "Support",
    "hero.schema.supportItems": "Help Desk, Networking, Windows",
    "hero.schema.live": "Live in production",
    "hero.highlight.degree": "B.S. Computer Science",
    "hero.highlight.cert": "Google Cybersecurity Certificate",
    "hero.highlight.bilingual": "Bilingual · English / Spanish",
    "hero.viewProjects": "View Projects",
    "hero.contactMe": "Contact Me",

    "cta.downloadCv": "Download CV",

    "experience.eyebrow": "Career",
    "experience.title": "Experience",
    "experience.current": "Current",
    "experience.subtitle": "Hands-on technical support, database work, and software development.",
    "experience.focus": "Focus areas",

    "projects.eyebrow": "Portfolio",
    "projects.title": "Projects",
    "projects.subtitle":
      "Enterprise, desktop, and web applications, from a billing system in production to a GPU-accelerated video analysis app.",
    "projects.featured": "Featured Project",
    "projects.viewFullSize": "View full size",
    "projects.download": "Download for Windows",
    "projects.viewCode": "View Code",
    "projects.viewOnGithub": "View on GitHub",
    "projects.viewProduction": "View Production Site",
    "projects.privateRepo": "Private Repository",
    "projects.liveDemo": "Live Demo",
    "projects.moreOn": "More work on",
    "projects.builtWith": "Built with",
    "projects.more": "More projects",
    "projects.authorizedOnly": "Internal system, authorized access only",
    "projects.productionHint": "Opens the system's sign-in screen",
    "projects.myRole": "My role",
    "projects.gallery": "Inside the system",
    "projects.challenges": "Technical challenges & decisions",
    "projects.demoData": "Demo environment — fictional data",

    "education.eyebrow": "Background",
    "education.title": "Education & Certifications",
    "education.viewCertificate": "View Certificate",
    "education.verifyCertificate": "View Certificate — official verification on Coursera",
    "education.verified": "Verified credential",

    "skills.eyebrow": "Toolbox",
    "skills.title": "Skills & Tools",
    "skills.subtitle": "Technologies and practices I use in real projects and support work.",
    "skills.core": "Core stack",
    "skills.coreHint": "What I work with most, by area. Highlighted again in each category below.",

    "contact.eyebrow": "Contact",
    "contact.title": "Let's build something meaningful.",
    "contact.emailLabel": "Email",
    "contact.elsewhere": "Find me online",
    "contact.text":
      "I’m open to collaborations, freelance work, or full-time roles. The fastest way to reach me is by email.",
    "contact.based": "Based in Bayamón, Puerto Rico",
    "contact.copy": "Copy",
    "contact.copied": "Copied!",
    "contact.send": "Send me a message",

    "footer.builtWith": "Built with Astro & Tailwind CSS",
    "footer.nav": "Navigate",
    "footer.connect": "Connect",

    "notFound.title": "Page not found · William A. Rosado Pérez",
    "notFound.description": "The page you’re looking for doesn’t exist.",
    "notFound.heading": "Page not found",
    "notFound.text": "Oops! The page you’re looking for doesn’t exist.",
    "notFound.back": "Back to Home",
  },
  es: {
    "meta.title": "William A. Rosado Pérez — Desarrollador de Software, Soporte IT y Bases de Datos",
    "meta.description":
      "Desarrollador de software y soporte IT y de bases de datos en Bayamón, PR. Aplicaciones full-stack con Node.js y SQL Server, una de ellas en producción.",
    "meta.ogLocale": "es_LA",
    "meta.ogImageAlt": "William A. Rosado Pérez — Portafolio de desarrollador de software",

    "a11y.skip": "Saltar al contenido",
    "a11y.mainNav": "Principal",
    "a11y.language": "Idioma",
    "a11y.backToTop": "Volver arriba",
    "a11y.socialLinks": "Redes sociales",
    "a11y.profiles": "Perfiles",
    "a11y.highlights": "Aspectos destacados",
    "a11y.technologies": "Tecnologías",
    "a11y.techAndSkills": "Tecnologías y habilidades",
    "a11y.keyFeatures": "Funciones principales",
    "a11y.availableBadge": "Disponible para trabajar — ir a contacto",
    "a11y.screenshotOf": "Captura de",
    "a11y.enlargeScreenshot": "Ampliar captura de",
    "a11y.projectScreenshot": "Captura del proyecto",
    "a11y.close": "Cerrar",
    "a11y.emailCopied": "Correo electrónico copiado al portapapeles",

    "nav.home": "Inicio",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.skills": "Habilidades",
    "nav.contact": "Contacto",
    "nav.education": "Educación",
    "nav.menu": "Menú",

    "a11y.openMenu": "Abrir menú",
    "a11y.closeMenu": "Cerrar menú",
    "a11y.roles": "Roles",
    "a11y.stackDiagram": "Diagrama de las capas en las que trabajo, desde la interfaz hasta la base de datos y el soporte",

    "hero.available": "Disponible para trabajar",
    "hero.location": "Bayamón, Puerto Rico",
    "hero.greeting": "Hola, soy",
    "hero.role.dev": "Desarrollador de Software",
    "hero.role.it": "Soporte IT",
    "hero.role.db": "Soporte de Bases de Datos",
    "hero.bio":
      "Desarrollo aplicaciones web full-stack y de escritorio con JavaScript, Node.js, Python y SQL Server, incluido un sistema empresarial de facturación de servicios que ya funciona en producción. En mi día a día brindo soporte de help desk y bases de datos en Solutions by Design.",
    "hero.scroll": "Explorar",
    "hero.schema.title": "Un stack, de punta a punta",
    "hero.schema.interface": "Interfaz",
    "hero.schema.server": "Servidor",
    "hero.schema.data": "Base de datos",
    "hero.schema.support": "Soporte",
    "hero.schema.supportItems": "Help Desk, redes, Windows",
    "hero.schema.live": "En producción",
    "hero.highlight.degree": "B.S. en Ciencias de Computadoras",
    "hero.highlight.cert": "Google Cybersecurity Certificate",
    "hero.highlight.bilingual": "Bilingüe · Inglés / Español",
    "hero.viewProjects": "Ver proyectos",
    "hero.contactMe": "Contáctame",

    "cta.downloadCv": "Descargar CV",

    "experience.eyebrow": "Trayectoria",
    "experience.title": "Experiencia",
    "experience.current": "Actual",
    "experience.subtitle": "Soporte técnico práctico, trabajo con bases de datos y desarrollo de software.",
    "experience.focus": "Áreas de enfoque",

    "projects.eyebrow": "Portafolio",
    "projects.title": "Proyectos",
    "projects.subtitle":
      "Aplicaciones empresariales, de escritorio y web, desde un sistema de facturación en producción hasta una app de análisis de video acelerada por GPU.",
    "projects.featured": "Proyecto destacado",
    "projects.viewFullSize": "Ver en tamaño completo",
    "projects.download": "Descargar para Windows",
    "projects.viewCode": "Ver código",
    "projects.viewOnGithub": "Ver en GitHub",
    "projects.viewProduction": "Ver sitio en producción",
    "projects.privateRepo": "Repositorio privado",
    "projects.liveDemo": "Demo en vivo",
    "projects.moreOn": "Más proyectos en",
    "projects.builtWith": "Tecnologías",
    "projects.more": "Más proyectos",
    "projects.authorizedOnly": "Sistema interno, acceso solo para usuarios autorizados",
    "projects.productionHint": "Lleva a la pantalla de acceso del sistema",
    "projects.myRole": "Mi participación",
    "projects.gallery": "Recorrido por el sistema",
    "projects.challenges": "Retos y decisiones técnicas",
    "projects.demoData": "Entorno de demostración — datos ficticios",

    "education.eyebrow": "Formación",
    "education.title": "Educación y certificaciones",
    "education.viewCertificate": "Ver certificado",
    "education.verifyCertificate": "Ver certificado — verificación oficial en Coursera",
    "education.verified": "Credencial verificada",

    "skills.eyebrow": "Herramientas",
    "skills.title": "Habilidades y herramientas",
    "skills.subtitle": "Tecnologías y prácticas que uso en proyectos reales y en mi trabajo de soporte.",
    "skills.core": "Tecnologías principales",
    "skills.coreHint": "Con lo que más trabajo, por área. También aparecen resaltadas en cada categoría.",

    "contact.eyebrow": "Contacto",
    "contact.title": "Construyamos algo que genere impacto.",
    "contact.emailLabel": "Correo",
    "contact.elsewhere": "Encuéntrame en línea",
    "contact.text":
      "Estoy disponible para colaboraciones, trabajos freelance o empleos a tiempo completo. La forma más rápida de contactarme es por correo electrónico.",
    "contact.based": "Ubicado en Bayamón, Puerto Rico",
    "contact.copy": "Copiar",
    "contact.copied": "¡Copiado!",
    "contact.send": "Envíame un mensaje",

    "footer.builtWith": "Hecho con Astro y Tailwind CSS",
    "footer.nav": "Navegación",
    "footer.connect": "Conecta",

    "notFound.title": "Página no encontrada · William A. Rosado Pérez",
    "notFound.description": "La página que buscas no existe.",
    "notFound.heading": "Página no encontrada",
    "notFound.text": "¡Uy! La página que buscas no existe.",
    "notFound.back": "Volver al inicio",
  },
} as const;

export type UiKey = keyof (typeof ui)["en"];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}
