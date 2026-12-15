# Website Resmi MI Al-Khoiriyah BANI YUSUF

Portal informasi resmi dan Penerimaan Peserta Didik Baru (PPDB) **MI Al-Khoriyah BANI YUSUF** yang dibangun dengan Next.js App Router, React, TypeScript, dan Tailwind CSS.

## Informasi Madrasah

- **Nama Madrasah**: MI Al-Khoriyah BANI YUSUF
- **Alamat**: Jl. Salacau No.24, Kp. Sinarmukti RT.03, RW.04 Ds. Salacau Kec. Batujajar Kab. Bandung Barat
- **Kontak Website (Telepon / WhatsApp)**: `089605307659`
- **Jadwal Pendaftaran PPDB**: Senin - Jum'at (08.00 - 14.00 WIB)
- **Tempat Pendaftaran**: Jl. Salacau No.24, Kp. Sinarmukti RT.03, RW.04 Ds. Salacau Kec. Batujajar Kab. Bandung Barat
- **Narahubung PPDB**: `0853-1610-6106` / `0831-1468-4073`

## Fitur & Halaman Utama

- **Beranda (`/`)**: Hero identitas madrasah, statistik sekolah, keunggulan, sambutan kepala madrasah, profil guru, preview program & ekstrakurikuler, berita terbaru, testimoni wali murid, dan FAQ.
- **Profil Madrasah (`/profil`)**: Identitas & legalitas madrasah, struktur organisasi, sejarah singkat, visi & misi, dan daftar tenaga pendidik.
- **Program & Ekstrakurikuler (`/program`)**: Program unggulan per jenjang Kelas 1–6 serta daftar ekstrakurikuler (_Tahfidz, Tari Jaipongan, Renang, Hadroh, Matematika, Karate, Volleyball_).
- **Fasilitas Sekolah (`/fasilitas`)**: _Gedung Sekolah, Sarana Ibadah, Tempat Bermain, Kantin, Perpustakaan, Free Wifi Hotspot Area, Lapangan Olahraga, LCD Proyektor dan Komputer, dan Smart TV_.
- **Warta & Prestasi (`/warta` & `/warta/[slug]`)**: Publikasi prestasi siswa, kegiatan madrasah, pengumuman PPDB, artikel parenting, dan agenda rutin madrasah.
- **Portal PPDB (`/ppdb`)**: Informasi jadwal & lokasi pendaftaran, kuota gelombang, alur pendaftaran, syarat & rincian biaya, formulir pra-pendaftaran online (`/api/ppdb`), dan fitur cek status pendaftaran.
- **Kontak & Lokasi (`/kontak`)**: Informasi kontak resmi, jam pelayanan, formulir pesan (`/api/kontak`), serta peta Google Maps interaktif.

## Teknologi yang Digunakan

- **Framework**: Next.js 16 (App Router, Turbopack, Cache Components)
- **UI & Styling**: React 19, Tailwind CSS v4, Radix UI Tabs, Lucide Icons, Framer Motion
- **Form & Validasi**: React Hook Form + Zod
- **Bahasa**: TypeScript 5

## Menjalankan Proyek Secara Lokal

Pastikan Node.js (v20+) dan npm sudah terpasang.

1. Instal dependensi (jika belum):

```bash
npm install
```

2. Jalankan server pengembangan lokal:

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser (mendukung tampilan desktop, tablet, dan HP).

3. Pemeriksaan kualitas kode & build produksi:

```bash
npm run lint
npm run build
npm run start
```

## Struktur Direktori Utama

- `src/app/` — Halaman App Router (`page.tsx`, `profil/`, `program/`, `fasilitas/`, `warta/`, `ppdb/`, `kontak/`, dan `api/`)
- `src/components/common/` — Komponen bersama (`Header.tsx`, `Footer.tsx`, `WhatsAppFloating.tsx`)
- `src/components/sections/` — Seksi halaman beranda
- `src/lib/cms.ts` — Pusat konfigurasi konten madrasah (kontak, alamat, fasilitas, program, ekstrakurikuler, PPDB, berita)
- `src/lib/ppdb-store.ts` — Skema validasi & penyimpanan runtime pendaftaran PPDB
- `public/` — Aset statis (`images/`, `docs/`, `logo.png`)
