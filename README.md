# Muhammad Fajar Sidiq — Diplomatic & MUN Portfolio

Portfolio pribadi Muhammad Fajar Sidiq: diplomat muda dan peserta Model United Nations, menampilkan konferensi internasional, penghargaan, sertifikat terverifikasi, kepemimpinan pendidikan global, dan dokumentasi kegiatan.

## Fitur

- Landing page hero dengan latar belakang collase foto dan scene WebGL.
- Bagian tentang: bio singkat, ringkasan profesional, kontak, bahasa, lokasi.
- Bagian pengalaman: riwayat peran organisasi, kepemimpinan, dan posisi diplomatik.
- Bagian jalur karir (journey): timeline kegiatan MUN dan diplomasi.
- Bagian sertifikat: koleksi sertifikat terverifikasi dengan filter dan modal.
- Bagian pencapaian (achievements): badge dan penghargaan.
- Bagian keahlian (skills): rentang kompetensi dan konteks penggunaannya.
- Bagian galeri: dokumentasi foto konferensi dan kegiatan.
- Bagian kontak: formulir pesan (frontend, tanpa backend bawaan).
- Navigasi halaman lengkap dengan header dan modal detail.

## Tech stack

- Frontend: React 19, Vite 8, Tailwind CSS 4, TypeScript, Motion (animasi), Lucide icons.
- AI (opsional, diserver): Gemini API melalui paket `@google/genai`. API key disimpan di sisi server (`.env`), bukan di kode klien.
- Server: Express (`scripts` isi logic build saja; server opsional untuk proses API Gemini).
- Deploy target: Vercel (konfigurasi di `vercel.json`).
- Build: Vite + plugin Tailwind + postbuild script untuk menyalin asset dan menyisipkan preload tag untuk gambar hero.

## Struktur folder

- `src/` — kode aplikasi React (components, data, utils, main entry).
- `src/components/` — komponen halaman: Hero, About, Experience, Journey, Certificates, Achievements, Skills, Gallery, Contact, Footer, Navbar, dll.
- `src/data/portfolioData.ts` — data konten portfolio (profil, pengalaman, sertifikat, galeri).
- `src/utils/` — utilitas: carousel, clipboard, heroCollage, dengan test di sampingnya.
- `scripts/postbuild.mjs` — script pasca-build: menyalin `src/assets` ke `dist`, menyisipkan `<link rel="preload">` untuk gambar hero.
- `public/assets/` — aset statis: foto, sertifikat, dokumen PDF, video.
- `vercel.json` — konfigurasi deploy ke Vercel (framework Vite, rewrite SPA, headers cache).
- `vite.config.ts` — konfigurasi Vite termasuk plugin copy asset.

## Cara menjalankan lokal

1. Pasang dependensi: `npm install`
2. Salin `.env.example` ke `.env.local` dan set `GEMINI_API_KEY` jika ingin fitur AI.
3. Jalankan: `npm run dev`
4. Buka `http://localhost:3000`

## Cara build

```bash
npm run build
```

Hasil build ada di folder `dist/`.

## Cara deploy ke Vercel

1. Hubungkan project ke Vercel.
2. Set environment variable `GEMINI_API_KEY` di panel Vercel.
3. Deploy.

## Catatan keamanan

- API key Gemini tidak dikode dalam source. Konfigurasi melalui `.env`/environment variable.
- `.env` dan file rahasia lain tidak disertakan dalam repo ini.
- Data kontak di `portfolioData.ts` adalah data pribadi pemilik portfolio, bukan rahasia sistem.
