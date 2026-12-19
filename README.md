# Muhammad Fajar Sidiq — Diplomatic & MUN Portfolio

Portfolio pribadi Muhammad Fajar Sidiq: diplomat muda dan peserta Model United Nations, menampilkan konferensi internasional, penghargaan, sertifikat terverifikasi, kepemimpinan pendidikan global, dan dokumentasi kegiatan.

## Tentang portfolio

- **Nama:** Muhammad Fajar Sidiq
- **Role:** Diplomat muda, pendidik English & Diplomacy, pendiri dan presiden UT Model United Nations Club (2024–2025), Head Chair C2C MUN 2026.
- **Latar belakang pendidikan:** Sarjana Ilmu Komunikasi (S1), Universitas Terbuka (lulus 2027).
- **Lokasi:** Jakarta, Indonesia.
- **Bahasa:** Indonesia (penduduk asli), Inggris (profesional).
- **Kontak:** 
  - Email: muhammadfajarsidiqalsaidi@gmail.com
  - Telepon/WhatsApp: +62 881-0830-00900
  - Instagram: @fajar_alsaidi12
  - LinkedIn: linkedin.com/in/fajar-alsaidi12

## Fitur aplikasi

- **Landing page hero:** background collage foto dan scene WebGL, tagline "Aspiring Diplomat. Lifelong Learner."
- **About section:** bio singkat, ringkasan profesional, kontak, bahasa, lokasi, institusi.
- **Experience section:** riwayat peran organisasi, kepemimpinan, posisi diplomatik (berdasarkan data `portfolioData.ts`).
- **Journey section:** timeline kegiatan MUN dan diplomasi.
- **Certificates section:** koleksi sertifikat terverifikasi dengan filter dan modal detail.
- **Achievements section:** badge dan penghargaan.
- **Skills section:** rentang kompetensi dan konteks penggunaannya.
- **Gallery section:** dokumentasi foto konferensi dan kegiatan (galeri).
- **Contact section:** formulir pesan (frontend, tanpa backend bawaan), tombol email/WhatsApp.
- **Navigasi:** header dan modal detail.

## Tech stack

- **Frontend:** React 19, Vite 8, Tailwind CSS 4, TypeScript, Motion (animasi), Lucide icons.
- **AI (opsional, di sisi server):** Gemini API via paket `@google/genai`. API key disimpan di `.env` / environment variable, tidak dikode di klien. Jika tidak diisi, aplikasi tetap berjalan normal tanpa fitur AI.
- **Backend (opsional):** Express (`server.ts` atau script) hanya jika dipakai untuk API Gemini; jika tidak, frontend jalan sendiri.
- **Deploy:** Vercel (konfigurasi di `vercel.json`). Atau static hosting lain (Nginx, GitHub Pages, dll.) dengan build `npm run build`.
- **Build:** Vite + plugin Tailwind + postbuild script (`scripts/postbuild.mjs`) untuk menyalin asset dan menyisipkan preload tag untuk gambar hero.

## Cara menjalankan lokal

1. Pasang dependensi: `npm install`
2. (Opsional) Salin `.env.example` ke `.env.local`, isi `GEMINI_API_KEY` jika ingin fitur AI.
3. Jalankan: `npm run dev`
4. Buka `http://localhost:3000`

## Cara build

```bash
npm run build
```

Hasil build ada di folder `dist/`.

## Cara deploy ke Vercel

1. Hubungkan project ke Vercel (atau gunakan CLI `vercel`).
2. Set environment variable `GEMINI_API_KEY` di panel Vercel (opsional, hanya jika fitur AI dipakai).
3. Deploy.

## Struktur folder

- `src/` — kode aplikasi React (components, data, utils, main entry).
- `src/components/` — komponen halaman: Hero, About, Experience, Journey, Certificates, Achievements, Skills, Gallery, Contact, Footer, Navbar, dll.
- `src/data/portfolioData.ts` — data konten portfolio (profil, pengalaman, sertifikat, galeri, kontak).
- `src/utils/` — utilitas: carousel, clipboard, heroCollage, dengan test di sampingnya.
- `scripts/postbuild.mjs` — script pasca-build: menyalin `src/assets` ke `dist`, menyisipkan preload tag untuk gambar hero.
- `public/assets/` — aset statis: foto, sertifikat, dokumen PDF, video.
- `vercel.json` — konfigurasi deploy ke Vercel (framework Vite, rewrite SPA, headers cache).
- `vite.config.ts` — konfigurasi Vite termasuk plugin copy asset.
- `.env.example` — contoh variabel environment (nama saja, tanpa nilai).
- `package.json` — nama project: `muhammad-fajar-sidiq-portfolio` (sudah direname dari `react-example`).

## Catatan keamanan

- API key Gemini tidak dikode dalam source. Konfigurasi melalui `.env` / environment variable.
- `.env` dan file rahasia lain tidak disertakan dalam repo ini (hanya `.env.example`).
- Data kontak di `portfolioData.ts` adalah data pribadi pemilik portfolio, bukan rahasia sistem.
- Aplikasi ini dibangun sebagai portfolio pribadi, bukan produk komersial, dan tidak mengumpulkan data pengguna kecuali yang dipilih pengguna saat menggunakan formulir kontak (yang hanya membuka link mailto/WhatsApp).
