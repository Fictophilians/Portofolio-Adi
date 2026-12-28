export interface Project {
  name: string;
  description: { id: string; en: string };
  stack: string[];
  /** "owner/repo" — used to enrich the card from the GitHub API. */
  slug: string;
  /** Defaults to https://github.com/<slug> when omitted. */
  repo?: string;
  featured?: boolean;
  collaboration?: boolean;
}

/**
 * Curated list. Cards navigate only to the GitHub repository.
 * Static data is the fallback when the GitHub API is unavailable.
 */
export const projects: Project[] = [
  {
    name: "DevHunter",
    description: {
      id: "Aplikasi pelacak lamaran kerja & magang: auth cookie multi-user, CRUD lamaran dengan status pipeline, dashboard analitik, dan persistensi PostgreSQL lewat Prisma.",
      en: "Job & internship application tracker: multi-user cookie auth, application CRUD with a status pipeline, analytics dashboard, and PostgreSQL persistence via Prisma.",
    },
    stack: ["TypeScript", "React", "Express", "PostgreSQL"],
    slug: "Fictophilians/DevHunter",
    repo: "https://github.com/Fictophilians/DevHunter",
    featured: true,
  },
  {
    name: "FadeIn",
    description: {
      id: "Sistem booking barbershop: REST API dan client Flutter. Pelanggan memilih layanan & jadwal, admin mengelola barber, layanan, foto, dan status booking.",
      en: "Barbershop booking system: REST API plus Flutter client. Customers pick services & schedules; admins manage barbers, services, photos, and booking status.",
    },
    stack: ["Express", "MySQL", "JWT", "Flutter"],
    slug: "Fictophilians/FadeIn",
    featured: true,
  },
  {
    name: "Bloggerist",
    description: {
      id: "Aplikasi blog mobile dengan backend Express terpisah — otentikasi JWT, CRUD artikel, kategori, dan pencarian. Card ini menuju repo aplikasi Flutter; backend ada di repo BackendBloggerist-express.",
      en: "Mobile blog app with a separate Express backend — JWT auth, article CRUD, categories, and search. This card opens the Flutter app repo; the backend lives in BackendBloggerist-express.",
    },
    stack: ["Flutter", "Dart", "Express", "JWT"],
    slug: "Fictophilians/BlogApp-Bloggerist",
    featured: true,
  },
  {
    name: "BookVault",
    description: {
      id: "Aplikasi perpustakaan umum: client Flutter dengan backend Express, Prisma, dan PostgreSQL (Supabase). Mendukung katalog berpaginasi, auth JWT, peminjaman 7 hari dengan hitung denda otomatis, panel admin, dan sinkronisasi foto profil.",
      en: "Public library app: Flutter client with an Express, Prisma, and PostgreSQL (Supabase) backend. Features a paginated catalog, JWT auth, 7-day loans with automatic late-fee calculation, an admin panel, and synced profile photos.",
    },
    stack: ["Flutter", "TypeScript", "Express", "PostgreSQL"],
    slug: "Fictophilians/BookVault",
    repo: "https://github.com/Fictophilians/BookVault",
    featured: true,
  },
  {
    name: "NOIR",
    description: {
      id: "Pengalaman belanja online modern: katalog produk, halaman detail, dan alur checkout dalam satu antarmuka e-commerce.",
      en: "A modern online shopping experience: product catalog, detail pages, and a checkout flow in one e-commerce interface.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    slug: "Fictophilians/PROJEK-UJI-LEVEL-NOIR",
    featured: true,
  },
  {
    name: "Dinely",
    description: {
      id: "Aplikasi pemesanan makanan berbasis Svelte — menu, keranjang, dan checkout. Proyek kolaborasi; kontribusi saya sebagai kontributor terbesar kedua di repo ini.",
      en: "Svelte-based food ordering app — menu, cart, and checkout. A collaboration project; I am the second-largest contributor to this repository.",
    },
    stack: ["Svelte", "JavaScript"],
    slug: "aras-SIGMA/Dinely",
    repo: "https://github.com/aras-SIGMA/Dinely",
    collaboration: true,
  },
  {
    name: "D.N Biografi",
    description: {
      id: "Website profil biografis D.N. Aidit — tokoh politik Indonesia — dengan section biografi, kiprah politik, pemikiran, dan galeri foto. Proyek inilah yang mengantarkan sertifikat Dicoding Belajar Dasar Pemrograman Web saya.",
      en: "A biographical profile website about D.N. Aidit, an Indonesian political figure, with sections on his biography, political career, ideology, and photo gallery. The project behind my Dicoding Belajar Dasar Pemrograman Web certificate.",
    },
    stack: ["HTML", "CSS"],
    slug: "Fictophilians/D.N-Biografi",
    repo: "https://github.com/Fictophilians/D.N-Biografi",
  },
];
