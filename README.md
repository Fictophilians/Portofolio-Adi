# Portofolio — Adi Setio Nugroho

Website portofolio satu halaman: Full-Stack & Backend Developer dari Depok.
Dibangun dengan Vite + React 19 + TypeScript + Tailwind CSS v4, animasi Framer Motion.

## Menjalankan

```bash
npm install
npm run dev      # development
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
- **WhatsApp**: sudah terisi di `profile.ts` dan tampil di section kontak (layout 2×2) serta footer.

## Desain

Token visual ada di `src/index.css` (`@theme` Tailwind v4) dan didokumentasikan di `design.md`:
identitas API Console + blueprint — kanvas paper `#F7F7F4`/obsidian `#0E1013`, aksen signal blue
`#2563EB`, font Archivo (display), Inter (body), JetBrains Mono (route/label).

## Deploy

Repo ini adalah SPA statis — deploy ke Vercel langsung dari root repo (config di `vercel.json`).
