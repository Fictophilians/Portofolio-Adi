export type CertificationCategory = "Software Engineering" | "Data & AI" | "Professional Skills";

export interface Certification {
  title: string;
  issuer: string;
  /** Empty when the issue date is not shown on the certificate. */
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
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding",
    year: "",
    category: "Software Engineering",
    image: "sertifikat_dicoding-dasar-pemrograman-web.webp",
    // link: add the dicoding.com/certificates/... URL when available.
    context: {
      id: "Diraih saat membangun proyek D.N Biografi.",
      en: "Earned while building the D.N Biografi project.",
    },
  },
  {
    title: "Belajar Dasar Manajemen Proyek",
    issuer: "Dicoding",
    year: "",
    category: "Professional Skills",
    image: "sertifikat_dicoding-dasar-manajemen-proyek.webp",
    // link: add the dicoding.com/certificates/... URL when available.
    context: {
      id: "Fondasi siklus hidup dan metodologi manajemen proyek.",
      en: "Foundations of the project lifecycle and management methodologies.",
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
