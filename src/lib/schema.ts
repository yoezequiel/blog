export const PERSON_ID = 'https://yoezequiel.dev/#person';

export const person = {
  "@type": "Person",
  "@id": "https://yoezequiel.dev/#person",
  "name": "Ezequiel Casiano",
  "url": "https://yoezequiel.dev/",
  "alternateName": [
    "yoezequiel",
    "Casiano Ezequiel"
  ],
  "jobTitle": "Desarrollador Full-Stack",
  "description": "Desarrollador full-stack orientado a producto: web, APIs, bases de datos, apps móviles y deploy.",
  "image": "https://links.yoezequiel.dev/profile.png",
  "knowsAbout": [
    "TypeScript",
    "Astro",
    "React",
    "Node.js",
    "React Native",
    "Rust",
    "Inteligencia artificial aplicada"
  ],
  "knowsLanguage": "es",
  "sameAs": [
    "https://github.com/yoezequiel",
    "https://www.linkedin.com/in/yoezequiel/"
  ]
};

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
