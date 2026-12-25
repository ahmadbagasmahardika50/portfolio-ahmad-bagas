# Portofolio — Ahmad Bagas Mahardika

Website portofolio pribadi berbasis **Vue 3 + CSS modular (minim JavaScript)** bergaya **Editorial Minimalist & Technical Precision**, dibangun dengan standar **Anti-Slop Web Engineering** dan siap di-deploy ke **Vercel**.

## Struktur Proyek

```text
portfolio-ahmad-bagas/
├── index.html                  # Shell HTML ringan + SEO/Open Graph
├── vite.config.js              # Konfigurasi Vite + Vue 3
├── src/
│   ├── main.js                 # Entry point minimal (4 baris)
│   ├── App.vue                 # Layout utama & modal CV
│   ├── styles/main.css         # Desain CSS murni berbasis tokens
│   ├── data/profile.js         # Data profil, 6 proyek, 7 pengalaman, 25 sertifikat, 16 skill
│   └── components/
│       ├── GallerySection.vue
│       ├── ExperienceSection.vue
│       ├── CertificationsSection.vue
│       ├── ContactSection.vue
│       └── CvModal.vue
├── api/contact.js              # Vercel Serverless Function (Zod + honeypot + sanitasi)
├── public/assets/              # WebP teroptimasi, og-cover.png, & CV PDF
├── DESIGN.md                   # Sistem desain & hard gates anti-slop
├── biome.json                  # Linter & formatter (biomejs/biome)
├── knip.json                   # Dead-code checker (webpro-nl/knip)
├── .gitleaks.toml              # Secret scanner config (gitleaks/gitleaks)
├── .lighthouserc.json          # Quality gate Lighthouse CI
├── .github/workflows/anti-slop-gate.yml
└── vercel.json                 # Header keamanan + strict CSP + caching statis
```

## Referensi Anti-Slop GitHub yang Diterapkan

| Lapisan | Repositori | Implementasi |
|---|---|---|
| UI/UX Anti-Slop | [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop), [LeoStehlik/no-slop-ui](https://github.com/LeoStehlik/no-slop-ui) | `DESIGN.md`, palet editorial terang tanpa gradien ungu/neon |
| Frontend & Hygiene | [fikrifirmanf/frontend-unslop-mcp](https://github.com/fikrifirmanf/frontend-unslop-mcp), [biomejs/biome](https://github.com/biomejs/biome), [webpro-nl/knip](https://github.com/webpro-nl/knip), [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | `biome.json`, `knip.json`, `lucide-vue-next` |
| Backend & Security | [TirupMehta/anti-slop-web](https://github.com/TirupMehta/anti-slop-web), [colinhacks/zod](https://github.com/colinhacks/zod), [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) | `api/contact.js` (Zod + honeypot + sanitasi), `.gitleaks.toml`, `.gitignore` |
| Hosting & Quality Gate | [GoogleChrome/lighthouse-ci](https://github.com/GoogleChrome/lighthouse-ci), [dequelabs/axe-core](https://github.com/dequelabs/axe-core) | `vercel.json`, `.lighthouserc.json`, `.github/workflows/anti-slop-gate.yml` |

## Menjalankan Secara Lokal

```bash
npm install
npm run check:all   # Biome lint + Knip dead-code + Vite build
npm run dev         # Dev server Vite
```

## Deploy ke Vercel

1. Push folder ini ke repository GitHub baru.
2. Buka [Vercel](https://vercel.com/) → **Add New Project** → pilih repo GitHub.
3. Framework otomatis terdeteksi sebagai **Vite** (`npm run build` → `dist/`).
4. *(Opsional)* Tambahkan env vars `RESEND_API_KEY` dan `CONTACT_TO_EMAIL` di Vercel untuk mengaktifkan pengiriman email dari `/api/contact`.
