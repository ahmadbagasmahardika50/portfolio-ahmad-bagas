# DESIGN.md — Editorial Minimalist & Technical Precision

Referensi Anti-Slop:
- [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop)
- [LeoStehlik/no-slop-ui](https://github.com/LeoStehlik/no-slop-ui)
- [fikrifirmanf/frontend-unslop-mcp](https://github.com/fikrifirmanf/frontend-unslop-mcp)
- [TirupMehta/anti-slop-web](https://github.com/TirupMehta/anti-slop-web)

## 1. Visual Direction
**Editorial Minimalist & Technical Precision.**
Situs ini menampilkan profil teknik dan rekam jejak nyata Ahmad Bagas Mahardika secara jujur, terstruktur, cepat dimuat, dan bebas dekorasi berlebih.

## 2. Hard Gates (Dilarang)
- Gradien ungu/biru/neon gelap khas template AI (*Purple-Blue Gradient Syndrome*).
- *Glassmorphism* berat, *drop shadow* kabur berlebihan, atau animasi *hover* memantul.
- Angka statistik palsu (*fake metric grid*).
- Emoji sebagai pengganti ikon UI.
- "Tembok 25 sertifikat" yang dijejerkan sekaligus tanpa kurasi dan filter.
- *Login wall* di halaman utama (pengunjung harus langsung melihat galeri karya).

## 3. Color Tokens
| Token | Hex | Peran | Kontras |
|---|---|---|---|
| `--bg` | `#FAF9F6` | Latar utama (warm archival off-white) | — |
| `--surface` | `#FFFFFF` | Permukaan kartu & modal | — |
| `--surface-subtle` | `#F3F2EE` | Header tabel, strip metadata, hover lembut | — |
| `--ink` | `#0F172A` | Teks utama & heading | `> 15:1` di `--bg` |
| `--ink-secondary` | `#334155` | Isi paragraf & deskripsi | `> 9:1` di `--bg` |
| `--ink-muted` | `#475569` | Label sekunder & tanggal | `> 7:1` di `--bg` |
| `--border` | `#E2E0D8` | Garis pemisah tipis `1px` | Struktural |
| `--accent` | `#0F766E` | Aksen solid tunggal (Deep Editorial Teal) | `> 5.2:1` dgn putih |
| `--accent-hover` | `#115E59` | State hover aksen | `> 7:1` dgn putih |
| `--accent-soft` | `#F0FDFA` | Latar pill aktif / sorotan halus | `> 5:1` dgn `--accent` |

## 4. Typography
- **Display & Body:** `Plus Jakarta Sans` (400, 500, 600, 700, 800) dengan fallback sistem `ui-sans-serif, system-ui, sans-serif`.
- **Technical Metadata:** `JetBrains Mono` (400, 500, 600) khusus untuk nomor seksi (`01 /`), tahun, kategori, dan *Credential ID*.
- Skala responsif memakai `clamp()`, *line-height* nyaman (`1.6` untuk body), dan batas lebar baca optimal (`65ch`).

## 5. Layout & Spacing Rules
- Kontainer utama `max-width: 1120px`, padding horizontal `24px` (mobile) hingga `40px` (desktop).
- Grid rapi berbasis garis tipis `1px` (`border`), radius terkendali (`6px–10px`).
- **25 Sertifikat:** 4 kartu sorotan di atas + tabel/daftar ringkas dengan pencarian *real-time* & filter 4 kategori.
- **7 Pengalaman:** Tab filter kategori (*Semua*, *Tech & Kepanitiaan*, *Operasional & Wirausaha*).
- **Aksesibilitas (WCAG AA):** Semantic HTML5, `focus-visible` ring jelas, `aria-label` lengkap, navigasi keyboard pada modal galeri (`ArrowLeft`, `ArrowRight`, `Escape`), serta menghormati `prefers-reduced-motion`.

## 6. Motion & Micro-interactions
- Transisi cepat (`150ms–180ms ease`), hanya untuk warna, border, dan opacity — tanpa bounce/parallax mengganggu.
- Modal & filter berubah secara deterministik dan langsung merespons input pengguna.

## 7. Security & Quality Gate
- Endpoint serverless `api/contact.js` (Node.js Web API) divalidasi ketat dengan **Zod** + *honeypot* anti-spam.
- Security headers & caching dikonfigurasi lewat `vercel.json`.
- Pengecekan otomatis di CI (`.github/workflows/anti-slop-gate.yml`): **Biome**, **Knip**, **Gitleaks**, dan **Lighthouse CI**.
