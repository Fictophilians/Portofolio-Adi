# Portofolio — Adi Setio Nugroho

[![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

**Live:** [portofolio-adi-chi.vercel.app](https://portofolio-adi-chi.vercel.app)

Website portofolio satu halaman milik Adi Setio Nugroho — Full-Stack & Backend Developer
dari Depok, Jawa Barat. Menyajikan profil, project pilihan (klik langsung ke repo GitHub),
keahlian dengan logo brand, sertifikat, dan kontak.

## Aktivitas GitHub

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=Fictophilians&background=0E1013&border=1E2329&stroke=2563EB&ring=2563EB&fire=2563EB&currStreakNum=F7F7F4&sideNums=F7F7F4&currStreakLabel=2563EB&sideLabels=8A9199&dates=8A9199&date_format=j%20M%5B%20Y%5D">
  <img src="https://streak-stats.demolab.com?user=Fictophilians&background=F7F7F4&border=D8D8D2&stroke=2563EB&ring=2563EB&fire=2563EB&currStreakNum=0E1013&sideNums=0E1013&currStreakLabel=2563EB&sideLabels=5B6470&dates=8A9199&date_format=j%20M%5B%20Y%5D" alt="GitHub streak Fictophilians" />
</picture>

Kartu streak di atas di-render live dari GitHub (bukan angka statis), jadi otomatis
ikut ter-update. Warnanya disamakan dengan token desain di `src/index.css` —
paper `#F7F7F4` / obsidian `#0E1013` / signal blue `#2563EB` — dan ikut dark/light mode.

## Fitur

- **Dwibahasa ID/EN** dengan toggle pill; seluruh antarmuka (termasuk label endpoint) diterjemahkan.
- **Dark/light mode** persisted di `localStorage`, default mengikuti tersimpan terakhir.
- Section bergaya dokumentasi API: header endpoint (`GET /projects`, `POST /contact`) dengan status `200 OK`.
- Hero interaktif: typewriter peran, spotlight mengikuti kursor di atas grid blueprint, kartu identitas dengan tilt kalem.
- Metadata project (bahasa, star) diperkaya live dari GitHub API dengan fallback data statis.
- SEO dasar: Open Graph/Twitter Card, `sitemap.xml`, `robots.txt`, dan structured data `Person` (JSON-LD).

## Proyek Pilihan

- [DevHunter](https://github.com/Fictophilians/DevHunter) — pelacak lamaran kerja/magang (TypeScript, React, Express, PostgreSQL)
- [FadeIn](https://github.com/Fictophilians/FadeIn) — sistem booking barbershop, REST API + Flutter (Express, MySQL, JWT)
- [Bloggerist](https://github.com/Fictophilians/BlogApp-Bloggerist) — aplikasi blog mobile Flutter dengan backend Express terpisah
- [BookVault](https://github.com/Fictophilians/BookVault) — aplikasi perpustakaan umum: Flutter + Express, Prisma, dan PostgreSQL (Supabase)
- [NOIR](https://github.com/Fictophilians/PROJEK-UJI-LEVEL-NOIR) — pengalaman belanja online modern (HTML, CSS, JavaScript)
- [Dinely](https://github.com/aras-SIGMA/Dinely) — aplikasi pemesanan makanan Svelte (kolaborasi)
- [D.N Biografi](https://github.com/Fictophilians/D.N-Biografi) — website profil biografis D.N. Aidit (HTML, CSS)

## Menjalankan

Persyaratan: Node.js 20+.

```bash
npm install
npm run dev      # development (http://localhost:5173)
npm run build    # production build (tsc + vite)
npm run preview  # preview hasil build
```

## Mengubah konten

Semua konten terpusat di `src/data/` — tidak perlu menyentuh komponen:

| File | Isi |
|---|---|
| `src/data/profile.ts` | Nama, username GitHub, peran, kontak (email/LinkedIn/WA), foto |
| `src/data/projects.ts` | Project unggulan yang tampil — card hanya menuju repo GitHub |
| `src/data/skills.ts` | Kategori keahlian |
| `src/data/certifications.ts` | Sertifikat yang sudah diraih (+ daftar yang sedang dikejar) |

Catatan konten:

- **Foto profil**: saat ini memakai avatar GitHub. Ganti `avatarUrl` di `profile.ts` dengan file lokal (mis. `/profile.jpg` di `public/`) saat foto asli siap.
- **Sertifikat Dicoding**: gambar sertifikat sudah termasuk di `src/assets/`. Tambahkan `link` verifikasi (`dicoding.com/certificates/...`) di `certifications.ts` kalau nanti tersedia.
- **WhatsApp**: sudah terisi di `profile.ts` dan tampil di section kontak (layout 2×2) serta footer; tampilan angkanya disensor sebagian dengan `*` lewat `src/lib/maskPhone.ts` sementara tautan `wa.me` tetap aktif.

## Struktur

```text
src/
├── components/   # Navbar, Hero, About, Projects, Skills, Certifications, Contact, Footer, Loader
│   ├── motion/   # Reveal + heading section ala endpoint
│   └── ui/       # IdentityCard, TechIcon (logo brand Simple Icons), InteractiveGrid
├── data/         # profile, projects, skills, certifications
├── github.ts     # enrichment metadata repo dari GitHub API (dengan fallback)
├── hooks.ts      # prefersReducedMotion, useTypewriter, useIsMobile
├── i18n.tsx      # kamus ID/EN + context bahasa
└── theme.tsx     # context tema light/dark
```

## Desain

Identitas visualnya **API Console + blueprint**: section tampil sebagai endpoint API,
latar grid blueprint, tombol kotak gaya bracket, dan label mono ala terminal.
Token visual ada di `src/index.css` (`@theme` Tailwind v4): kanvas paper `#F7F7F4` /
obsidian `#0E1013`, aksen signal blue `#2563EB`, font Archivo (display), Inter (body),
JetBrains Mono (route/label).

## Deploy

Repo ini adalah SPA statis. Production di-deploy ke Vercel dari branch `main`
(push ke `main` ter-deploy otomatis); pekerjaan baru dikerjakan di branch `develop`
lalu di-PR ke `main`. Konfigurasi di `vercel.json`.
