import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "id" | "en";

const dict = {
  id: {
    "nav.about": "Tentang",
    "nav.projects": "Proyek",
    "nav.skills": "Keahlian",
    "nav.certifications": "Sertifikat",
    "nav.contact": "Kontak",
    "hero.viewProjects": "Lihat Proyek",
    "hero.contactMe": "Hubungi Saya",
    "hero.tagline":
      "Siswa RPL yang membangun aplikasi web & mobile end-to-end — dari database dan API, sampai antarmuka yang benar-benar dipakai.",
    "hero.statusShort": "Terbuka untuk magang",
    "hero.statusFull": "Siswa RPL · Terbuka untuk magang",
    "hero.scroll": "Gulir ke bawah",
    "profile.contact": "Kontak",
    "about.title": "Tentang Saya",
    "about.p1":
      "Halo, saya Adi Setio Nugroho — siswa RPL dari Depok yang suka membangun aplikasi web & mobile dari ujung ke ujung: merancang database dan API-nya, lalu mengantarkannya ke antarmuka yang sederhana dipakai tapi tetap enak dilihat.",
    "about.p2":
      "Fokus saya di backend (Node.js/Express) dan full-stack (TypeScript, React, Flutter), dengan perhatian pada struktur yang bersih dan perilaku yang mudah diprediksi. Saat ini saya terbuka untuk kesempatan magang agar bisa belajar langsung di industri, berkontribusi pada produk nyata, dan mempercepat pertumbuhan saya sebagai developer.",
    "about.school": "SMKS Taruna Bhakti Depok — Rekayasa Perangkat Lunak",
    "skills.title": "Keahlian",
    "skills.subtitle": "Teknologi yang saya pakai untuk membangun dan men-deploy aplikasi.",
    "projects.title": "Proyek Pilihan",
    "projects.subtitle": "Klik kartu untuk membuka repositori GitHub-nya.",
    "projects.featured": "Unggulan",
    "projects.collaboration": "Kolaborasi",
    "projects.star": "star",
    "certs.title": "Sertifikat & Pelatihan",
    "certs.subtitle": "Sertifikat yang sudah diraih, dengan tautan verifikasi resmi.",
    "certs.verify": "Verifikasi",
    "certs.inProgress": "Sedang dikejar",
    "certs.inProgressNote": "Sertifikat berikut sedang dalam proses — belum diraih, jadi tidak ditampilkan sebagai pencapaian.",
    "github.title": "Aktivitas GitHub",
    "github.subtitle": "Ringkasan aktivitas publik di GitHub.",
    "github.publicRepos": "Repo publik",
    "github.followers": "Pengikut",
    "github.following": "Mengikuti",
    "github.languages": "Bahasa terbanyak",
    "github.less": "Sedikit",
    "github.more": "Banyak",
    "github.activity": "Aktivitas kontribusi",
    "contact.title": "Hubungi Saya",
    "contact.subtitle": "Punya peluang magang, proyek, atau sekadar ingin berdiskusi soal teknologi? Kotak masuk saya selalu terbuka.",
    "contact.email": "Kirim Email",
    "contact.copyEmail": "Salin email",
    "contact.copied": "Tersalin!",
    "footer.rights": "Seluruh hak cipta dilindungi.",
    "footer.builtWith": "Dibangun dengan React, TypeScript, dan Tailwind CSS.",
    "footer.backToTop": "Kembali ke atas",
  },
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.certifications": "Certifications",
    "nav.contact": "Contact",
    "hero.viewProjects": "View Projects",
    "hero.contactMe": "Contact Me",
    "hero.tagline":
      "An RPL student building web & mobile apps end-to-end — from databases and APIs to interfaces people actually use.",
    "hero.statusShort": "Open to internships",
    "hero.statusFull": "RPL Student · Open to internships",
    "hero.scroll": "Scroll down",
    "profile.contact": "Contact",
    "about.title": "About Me",
    "about.p1":
      "Hi, I'm Adi Setio Nugroho — an RPL student from Depok who loves building web & mobile applications end to end: designing the database and API, then delivering it through an interface that stays simple to use yet looks great.",
    "about.p2":
      "My focus is backend (Node.js/Express) and full-stack (TypeScript, React, Flutter), with a care for clean structure and predictable behavior. I'm currently open to internship opportunities to learn directly in industry, contribute to real products, and accelerate my growth as a developer.",
    "about.school": "SMKS Taruna Bhakti Depok — Software Engineering",
    "skills.title": "Skills",
    "skills.subtitle": "Technologies I use to build and deploy applications.",
    "projects.title": "Featured Projects",
    "projects.subtitle": "Click a card to open its GitHub repository.",
    "projects.featured": "Featured",
    "projects.collaboration": "Collaboration",
    "projects.star": "stars",
    "certs.title": "Certifications & Training",
    "certs.subtitle": "Certificates earned, with official verification links.",
    "certs.verify": "Verify",
    "certs.inProgress": "In progress",
    "certs.inProgressNote": "The following certificates are being pursued — not yet earned, so they are not shown as achievements.",
    "github.title": "GitHub Activity",
    "github.subtitle": "A summary of public activity on GitHub.",
    "github.publicRepos": "Public repos",
    "github.followers": "Followers",
    "github.following": "Following",
    "github.languages": "Top languages",
    "github.less": "Less",
    "github.more": "More",
    "github.activity": "Contribution activity",
    "contact.title": "Get in Touch",
    "contact.subtitle": "Have an internship opportunity, a project, or just want to talk tech? My inbox is always open.",
    "contact.email": "Send Email",
    "contact.copyEmail": "Copy email",
    "contact.copied": "Copied!",
    "footer.rights": "All rights reserved.",
    "footer.builtWith": "Built with React, TypeScript, and Tailwind CSS.",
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
