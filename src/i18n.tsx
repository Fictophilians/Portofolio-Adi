import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "id" | "en";

export const dict = {
  id: {
    "nav.about": "Tentang",
    "nav.projects": "Proyek",
    "nav.skills": "Keahlian",
    "nav.certifications": "Sertifikat",
    "nav.contact": "Kontak",
    "hero.prompt": "whoami",
    "hero.viewProjects": "Lihat Proyek",
    "hero.contactMe": "Hubungi Saya",
    "hero.tagline":
      "Siswa RPL yang membangun aplikasi web & mobile end-to-end — dari database dan API, sampai antarmuka yang benar-benar dipakai.",
    "hero.statusShort": "Terbuka untuk Bekerja",
    "hero.statusFull": "Siswa Rekayasa Perangkat Lunak · Terbuka untuk Bekerja",
    "about.p1":
      "Halo, saya Adi Setio Nugroho — siswa RPL dari Depok yang suka membangun aplikasi web & mobile dari ujung ke ujung: merancang database dan API-nya, lalu mengantarkannya ke antarmuka yang sederhana dipakai tapi tetap enak dilihat.",
    "about.p2":
      "Fokus saya di backend (Node.js/Express) dan full-stack (TypeScript, React, Flutter), dengan perhatian pada struktur yang bersih dan perilaku yang mudah diprediksi. Saat ini saya terbuka untuk kesempatan kerja agar bisa belajar langsung di industri, berkontribusi pada produk nyata, dan mempercepat pertumbuhan saya sebagai developer.",
    "about.fieldName": "Nama",
    "about.fieldLocation": "Lokasi",
    "about.fieldStatus": "Status",
    "about.fieldFocus": "Fokus",
    "about.statusValue": "Siswa Rekayasa Perangkat Lunak · Terbuka untuk Bekerja",
    "about.school": "SMKS Taruna Bhakti Depok — Rekayasa Perangkat Lunak",
    "skills.subtitle": "Teknologi yang saya pakai untuk membangun dan men-deploy aplikasi.",
    "projects.subtitle": "Klik kartu untuk membuka repositori GitHub-nya.",
    "projects.filterAll": "Semua",
    "projects.filterLabel": "Saring berdasarkan teknologi",
    "projects.searchLabel": "Cari project",
    "projects.searchPlaceholder": "Cari nama, deskripsi, atau teknologi…",
    "projects.noResults": "Tidak ada project yang cocok dengan filter ini.",
    "projects.sortLabel": "Urutkan project",
    "projects.sortUpdated": "Terbaru",
    "projects.sortName": "Nama A-Z",
    "projects.sortStars": "Star terbanyak",
    "projects.featured": "Unggulan",
    "projects.collaboration": "Kolaborasi",
    "projects.star": "star",
    "certs.subtitle": "Sertifikat yang sudah diraih beserta buktinya.",
    "certs.verify": "Verifikasi",
    "contact.subtitle": "Punya peluang kerja, proyek, atau sekadar ingin berdiskusi soal teknologi? Kotak masuk saya selalu terbuka.",
    "footer.work": "Karya",
    "footer.social": "Sosial",
    "footer.contactCol": "Kontak",
    "footer.backToTop": "Kembali ke atas",
  },
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.certifications": "Certifications",
    "nav.contact": "Contact",
    "hero.prompt": "whoami",
    "hero.viewProjects": "View Projects",
    "hero.contactMe": "Contact Me",
    "hero.tagline":
      "An RPL student building web & mobile apps end-to-end — from databases and APIs to interfaces people actually use.",
    "hero.statusShort": "Open to Work",
    "hero.statusFull": "Software Engineering Student · Open to Work",
    "about.p1":
      "Hi, I'm Adi Setio Nugroho — an RPL student from Depok who loves building web & mobile applications end to end: designing the database and API, then delivering it through an interface that stays simple to use yet looks great.",
    "about.p2":
      "My focus is backend (Node.js/Express) and full-stack (TypeScript, React, Flutter), with a care for clean structure and predictable behavior. I'm currently open to work opportunities to learn directly in industry, contribute to real products, and accelerate my growth as a developer.",
    "about.fieldName": "Name",
    "about.fieldLocation": "Location",
    "about.fieldStatus": "Status",
    "about.fieldFocus": "Focus",
    "about.statusValue": "Software Engineering Student · Open to Work",
    "about.school": "SMKS Taruna Bhakti Depok — Software Engineering",
    "skills.subtitle": "Technologies I use to build and deploy applications.",
    "projects.subtitle": "Click a card to open its GitHub repository.",
    "projects.filterAll": "All",
    "projects.filterLabel": "Filter by technology",
    "projects.searchLabel": "Search projects",
    "projects.searchPlaceholder": "Search by name, description, or technology…",
    "projects.noResults": "No projects match these filters.",
    "projects.sortLabel": "Sort projects",
    "projects.sortUpdated": "Recently updated",
    "projects.sortName": "Name A–Z",
    "projects.sortStars": "Most stars",
    "projects.featured": "Featured",
    "projects.collaboration": "Collaboration",
    "projects.star": "stars",
    "certs.subtitle": "Certificates earned, with their proof shown.",
    "certs.verify": "Verify",
    "contact.subtitle": "Have a work opportunity, a project, or just want to talk tech? My inbox is always open.",
    "footer.work": "Work",
    "footer.social": "Social",
    "footer.contactCol": "Contact",
    "footer.backToTop": "Back to top",
  },
} as const;

export type DictKey = keyof (typeof dict)["id"];

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: DictKey) => string;
}

const Ctx = createContext<LangCtx>({
  lang: "id",
  setLang: () => {},
  t: (k) => k,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem("adi-lang") === "en" ? "en" : "id";
    } catch {
      return "id";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang === "id" ? "id" : "en";
    try {
      localStorage.setItem("adi-lang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const t = (k: DictKey) => dict[lang][k] ?? dict.id[k] ?? k;
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  return useContext(Ctx);
}
