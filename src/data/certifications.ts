export type CertificationCategory = "Software Engineering" | "Data & AI" | "Professional Skills";

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  category: CertificationCategory;
  /** Verification URL (e.g. dicoding.com/certificates/XXXX). Fill when available. */
  link?: string;
  /** Local image under src/assets, loaded via import.meta.glob in the component. */
  image?: string;
  context: { id: string; en: string };
}

/** Earned certificates only — never list one that has not been obtained. */
export const certifications: Certification[] = [
  {
    title: "Web Programming",
    issuer: "Dicoding",
    year: "2025",
    category: "Software Engineering",
    // link: add the dicoding.com/certificates/... URL when ready to publish.
    context: {
      id: "Diraih saat membangun proyek D.N Biografi.",
      en: "Earned while building the D.N Biografi project.",
    },
  },
];

/** Honest "in progress" list shown separately from earned certificates. */
export const certificationTargets: { title: string; issuer: string }[] = [
  { title: "SQL (Basic)", issuer: "HackerRank" },
  { title: "JavaScript (Basic)", issuer: "HackerRank" },
  { title: "Intro to SQL", issuer: "Kaggle" },
  { title: "JavaScript Algorithms & Data Structures", issuer: "freeCodeCamp" },
];
