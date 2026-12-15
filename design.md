# Design — Portofolio Adi Setio Nugroho

## Identitas: API Console + Blueprint

Portofolio ini memakai bahasa dokumentasi API: section tampil sebagai endpoint
(`GET /about`, `GET /projects`, `POST /contact`), status baris `200 OK`, dan latar
grid blueprint. Struktur halamannya (one-page, proyek → repo GitHub, sertifikat,
kontak) terinspirasi pola portfolio satu halaman, tetapi tanda tangan visualnya
sengaja berbeda: tidak ada loader terminal panjang, kartu 3D tilt/holo, teks
lipat-kertas, grid pointer interaktif, glow card, folder kaca, huruf-acak, atau
wordmark halftone raksasa.

Tiga kemiripan yang **disengaja** atas permintaan pemilik: isi card About
(NAMA/LOKASI/STATUS/FOKUS), logo brand di samping nama pada pill tech stack,
dan layout footer empat kolom.

## Komposisi

- 60% kanvas (`bg-base`), 30% permukaan (`surface-card`, border, chip), 10% aksen (`primary`).
- Sudut kotak: radius 3–8px untuk tombol, kartu, dan chip. Hairline lebih diutamakan daripada shadow.
- Ukuran langkah spasi 4px; kontainer maks 1120px; jarak antar-section 56–80px.

## Tokens (`src/index.css`)

| Token | Light | Dark | Peran |
|---|---|---|---|
| `--color-bg-base` | `#F7F7F4` | `#0E1013` | Latar halaman |
| `--color-surface-card` | `#FFFFFF` | `#171A1F` | Kartu & panel |
| `--color-surface-border` | `#E2E2D9` | `#262B33` | Border & divider |
| `--color-text-main` | `#14161A` | `#F2F3F5` | Teks utama |
| `--color-text-muted` | `#5C6068` | `#9AA3AF` | Teks sekunder |
| `--color-primary` | `#2563EB` | `#6EA8FF` | Aksen signal blue |
| `--color-accent-soft` | `#ECEFF5` | `#1E232B` | Hover & chip |
| `--color-success` | `#2E7D46` | `#2E7D46` | Status selesai/terbuka |

Font: Archivo (display), Inter (body), JetBrains Mono (route/label/command).
Logo tech stack memakai Simple Icons (warna brand asli; brand monokrom gelap
menyesuaikan tema).

## Grammar gerak

- Masuk section: fade + naik 18px, sekali, 420ms.
- Hover: border menguat, panah/ikon bergeser 2px, kartu naik 1–2px. Tanpa parallax.
- Loader: satu baris status `GET /portfolio — 200 OK` ±760ms.
- Toggle tema: crossfade warna 180ms (tanpa view-transition circle).
- `prefers-reduced-motion`: semua durasi dipaksa ~0; kursor berkedip dan loader dilewati.

## Aturan

- Warna hanya lewat token semantik; logo brand adalah satu-satunya pengecualian warna.
- Teks ≥ 4.5:1, target sentuh ≥ 40px, focus ring selalu terlihat.
- Konten hanya di `src/data/`; sertifikat hanya yang sudah diraih.
