# Design — Portofolio Adi Setio Nugroho

Referensi pola diambil dari portofolio Stefano (aras-SIGMA/Portofolio-stefano-2):
struktur satu halaman, loader terminal, hero dua kolom, folder sertifikat, heatmap GitHub.
Implementasi visualnya memakai sistem token sendiri di bawah ini — bukan salinan mentah.

## Arah visual

- **Teknis dan tenang**: nuansa terminal/dokumentasi API, cocok untuk positioning backend.
- **60-40-10**: 60% kanvas (`bg-base`), 30% permukaan (`surface-card`, border, chip), 10% aksen (`primary`).
- Light mode default; dark mode membalik peran kanvas/permukaan. Transisi tema memakai View Transition (clip-path circle dari tombol switch).

## Tokens (`src/index.css`)

| Token | Light | Dark | Peran |
|---|---|---|---|
| `--color-bg-base` | `#FAFAFA` | `#131316` | Latar halaman |
| `--color-surface-card` | `#FFFFFF` | `#1C1C22` | Kartu & panel |
| `--color-surface-border` | `#E6E6EA` | `#2E2E38` | Border & divider |
| `--color-text-main` | `#141419` | `#F5F5F7` | Teks utama |
| `--color-text-muted` | `#5E5E6B` | `#A6A6B2` | Teks sekunder |
| `--color-primary` | `#1560BD` | `#4A90D9` | Aksen denim: CTA, link aktif, indikator |
| `--color-accent-soft` | `#EEF2F7` | `#23232E` | Hover, chip, badge |

Font: Space Grotesk (display), Inter (body), JetBrains Mono (label mesin, 11–12px uppercase tracking 0.08em).

Radius: card 16px (`rounded-2xl`), pill penuh untuk tombol/chip. Shadow hanya pada hover kartu.

## Animasi

- Loader log terminal, lalu hero masuk dengan stagger (nama, typewriter, tagline FoldText per kata, CTA, kartu profil).
- `Reveal`: fade + translateY 24px sekali saat section masuk viewport.
- Hero parallax via `useScroll` (dimatikan di mobile & reduced motion).
- Judul section memakai efek huruf acak yang settle per karakter saat bahasa diganti.
- Project card: glow mengikuti pointer; sertifikat: kertas-kertas folder menyebar saat hover.
- Semua animasi menghormati `prefers-reduced-motion` (durasi dipaksa ~0, typewriter & parallax nonaktif).

## Aturan

- Warna hanya lewat token semantik. Dilarang hex baru di komponen.
- Teks ≥ 4.5:1, target sentuh ≥ 40px, focus ring selalu terlihat.
- Konten di `src/data/`, komponen tidak boleh meng-hardcode nama/project.
