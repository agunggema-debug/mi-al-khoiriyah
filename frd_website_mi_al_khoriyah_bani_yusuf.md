# Functional Requirements Document (FRD)
**Proyek:** Pengembangan Website Resmi & Portal PPDB **MI Al-Khoriyah BANI YUSUF**  
**Versi Dokumen:** 1.0  
**Target Stack:** React / Next.js (App Router), Tailwind CSS, Headless CMS / REST API  
**Target Audiens Utama:** Orang Tua / Wali Calon Peserta Didik, Siswa, Guru & Tenaga Kependidikan, Masyarakat Umum  

---

## 1. Latar Belakang & Tujuan Proyek
Berdasarkan evaluasi terhadap referensi website madrasah sebelumnya, website profil sekolah sering kali sudah memiliki struktur informasi dasar yang baik, namun masih lemah dalam hal **pembaruan konten berkala (berita/prestasi kosong)**, **akurasi tahun ajaran PPDB yang dinamis**, serta **kedalaman informasi tenaga pendidik, fasilitas, dan alur pendaftaran**.

### Tujuan Utama Website MI Al-Khoriyah BANI YUSUF:
1. **Membangun Kepercayaan Orang Tua (Trust & Credibility):** Menampilkan profil madrasah, legalitas/akreditasi, kualifikasi guru, fasilitas, serta dokumentasi kegiatan nyata secara transparan dan modern.
2. **Konversi Pendaftaran Siswa Baru (PPDB):** Menyediakan alur informasi dan formulir pendaftaran online yang mudah diakses, jelas biayanya, dan terintegrasi langsung dengan WhatsApp admin.
3. **Kemudahan Pembaruan Konten (Dynamic Content):** Memastikan bagian warta/prestasi dan periode PPDB selalu mutakhir melalui sistem manajemen konten (CMS) sehingga tidak pernah tampil kosong atau kedaluwarsa.

---

## 2. Panduan Style UI/UX (Memikat Orang Tua Calon Murid)
Desain antarmuka harus mencerminkan karakter **Islami yang hangat, modern, ramah anak, dan profesional** agar orang tua merasa yakin menitipkan pendidikan dasar anaknya.

### 2.1 Palet Warna & Tipografi
* **Warna Utama (Primary):** *Emerald Green* (`#047857` / `#065F46`) — melambangkan identitas Islami, ketenangan, dan pertumbuhan.
* **Warna Sekunder (Secondary):** *Warm Gold / Amber* (`#D97706` / `#F59E0B`) — sebagai aksen prestasi, akreditasi, dan tombol *Call-to-Action* (CTA) utama.
* **Warna Latar (Background):** *Warm Off-White / Cream* (`#FAFAF9` / `#FFFFFF`) — memberikan kesan bersih, luas, dan nyaman dibaca di layar ponsel maupun desktop.
* **Tipografi:**
  * *Heading:* `Plus Jakarta Sans` atau `Poppins` (tegas, modern, ramah).
  * *Body:* `Inter` atau `Nunito Sans` (keterbacaan tinggi untuk deskripsi program dan artikel).
  * *Aksen Arab (Opsional):* `Amiri` atau `Scheherazade New` untuk kutipan ayat/hadis atau kaligrafi.

### 2.2 Prinsip Pengalaman Pengguna (UX)
* **Mobile-First & Fast Loading:** Mayoritas orang tua mengakses tautan sekolah melalui WhatsApp di ponsel. Skor *Core Web Vitals* harus optimal menggunakan fitur *Image Optimization* dan *Server-Side Rendering (SSR)* pada Next.js.
* **Visual Storytelling (Real Photos > Stock Photos):** Mengutamakan foto aktivitas nyata siswa yang ceria, interaksi hangat guru-murid, dan lingkungan belajar yang bersih.
* **Sticky Action Bar (Mobile) & Floating WhatsApp:** Tombol **"Daftar PPDB"** dan **"Tanya Admin (WhatsApp)"** selalu mudah dijangkau tanpa mengganggu pembacaan.
* **Micro-interactions & Motion:** Animasi halus (*Framer Motion*) saat gulir halaman (*scroll reveal*), transisi kartu program, dan efek *hover* yang elegan.

---

## 3. Arsitektur Teknologi (Frontend)
* **Framework:** Next.js 14+ (App Router) dengan TypeScript.
* **Styling & UI Components:** Tailwind CSS + Shadcn/UI (atau Radix UI) untuk aksesibilitas komponen.
* **Animasi & Ikon:** Framer Motion & Lucide React.
* **Manajemen Formulir & Validasi:** React Hook Form + Zod.
* **SEO & Metadata:** Next.js Metadata API (`generateMetadata`), OpenGraph dinamis untuk pratinjau tautan WhatsApp, serta `sitemap.xml` otomatis.
* **Integrasi CMS / Backend:** Headless CMS (misal: Sanity, Strapi, atau Laravel/Supabase API) agar staf sekolah dapat mengelola berita, galeri, dan status PPDB tanpa menyentuh kode.

---

## 4. Struktur Halaman (Sitemap)
1. `/` — **Beranda (Home)**
2. `/profil` — **Profil Madrasah** (Sejarah, Visi & Misi, Identitas & Akreditasi, Struktur Organisasi, Data Guru & Staf)
3. `/program` — **Program & Kurikulum** (Kurikulum Merdeka/Kemenag, Program Unggulan, Ekstrakurikuler, Pembiasaan Adab)
4. `/fasilitas` — **Fasilitas & Lingkungan Belajar** (Galeri Ruangan, Perpustakaan, Mushola, Area Bermain, Keamanan)
5. `/warta` & `/warta/[slug]` — **Warta, Agenda & Prestasi** (Berita kegiatan, artikel parenting/islami, papan prestasi siswa)
6. `/ppdb` — **Informasi & Pendaftaran PPDB** (Alur, Syarat, Jadwal Gelombang, Rincian Biaya/FAQ, Formulir Pendaftaran Online, Cek Status Pendaftaran)
7. `/kontak` — **Kontak & Lokasi** (Peta interaktif, jam operasional, formulir pesan, kontak WhatsApp resmi)

---

## 5. Spesifikasi Kebutuhan Fungsional (Functional Requirements)

### FR-01: Navigasi Global & Header
* **Deskripsi:** Header responsif yang menempel di bagian atas (*sticky navbar*).
* **Fitur Utama:**
  * Logo resmi **MI Al-Khoriyah BANI YUSUF** + tagline singkat.
  * Menu navigasi jelas: *Beranda, Profil, Program, Fasilitas, Warta & Prestasi, Kontak*.
  * Tombol CTA mencolok: **"Info PPDB [Tahun Ajaran Aktif]"** yang otomatis mengikuti konfigurasi CMS.
  * Drawer menu responsif untuk tampilan mobile.

### FR-02: Hero Section & Kepercayaan Instan (Beranda)
* **Deskripsi:** Bagian pembuka yang langsung menjawab pertanyaan utama orang tua dalam 5 detik pertama.
* **Fitur Utama:**
  * Headline emosional & persuasif (contoh: *"Membentuk Generasi Qur'ani, Berakhlak Mulia, dan Unggul dalam Prestasi"*).
  * Badge status resmi: **Terakreditasi [Grade]**, **Kurikulum Kemenag & Merdeka**, serta status **PPDB Dibuka**.
  * Dua tombol utama: **Daftar Sekarang** (mengarah ke `/ppdb`) dan **Konsultasi via WhatsApp** (otomatis mengisi template pesan sapaan orang tua).
  * Hero visual berupa kolase foto kegiatan siswa atau video singkat (*lightweight loop*) suasana madrasah.

### FR-03: Statistik & Keunggulan Utama (Mengatasi Kelemahan Data Minim)
* **Deskripsi:** Menampilkan kredibilitas madrasah secara terukur dan dinamis dari CMS.
* **Fitur Utama:**
  * Counter animasi untuk: Jumlah Siswa Aktif, Jumlah Pendidik & Tenaga Kependidikan (beserta persentase kualifikasi S1/S2), Tahun Pengabdian, serta Jumlah Prestasi.
  * Kartu **"Mengapa Memilih MI Al-Khoriyah BANI YUSUF?"** (Keamanan lingkungan, rasio kelas ideal, pembiasaan ibadah harian, komunikasi intensif guru-wali murid).

### FR-04: Sambutan Kepala Madrasah & Profil Pendidik
* **Deskripsi:** Membangun kedekatan personal antara pimpinan/guru dengan calon orang tua.
* **Fitur Utama:**
  * Foto profesional Kepala Madrasah, nama lengkap & gelar, serta kutipan/pesan pendidikan yang hangat.
  * Bagian **Kenali Guru Kami** (pada halaman `/profil` & cuplikan di beranda) yang menampilkan foto, nama, jabatan/mata pelajaran, dan latar belakang pendidikan guru sehingga orang tua yakin anaknya dibimbing tenaga kompeten.

### FR-05: Program Unggulan & Ekstrakurikuler Interaktif
* **Deskripsi:** Menyajikan kurikulum dan program pembiasaan secara terstruktur dengan metode pelaksanaan yang jelas.
* **Fitur Utama:**
  * Tab / Accordion interaktif untuk kategori: **Program Tahfidz & Keagamaan**, **Akademik & Dwi-Bahasa**, **Pembiasaan Karakter & Adab**, serta **Ekstrakurikuler Bakat & Minat**.
  * Setiap kartu program menampilkan: *Deskripsi singkat, Target capaian per jenjang kelas (Kelas 1–6), Metode pembelajaran, dan Foto kegiatan*.

### FR-06: Warta, Prestasi & Galeri Kegiatan (Mengatasi Kelemahan Konten Kosong)
* **Deskripsi:** Modul publikasi dinamis agar website selalu tampak hidup dan aktif.
* **Fitur Utama:**
  * Filter kategori: *Semua, Prestasi Siswa, Kegiatan Madrasah, Pengumuman, Artikel Parenting*.
  * **Fallback cerdas:** Jika kategori tertentu belum memiliki artikel baru, sistem secara otomatis menampilkan galeri dokumentasi kegiatan terbaru atau agenda rutin madrasah—**tidak boleh menampilkan teks "Belum Ada Warta Terbaru" secara kosong**.
  * Halaman detail artikel (`/warta/[slug]`) dilengkapi tombol bagikan ke WhatsApp & Facebook.

### FR-07: Portal PPDB Dinamis & Formulir Pendaftaran Online (Mengatasi Kelemahan Tahun Ajaran Kedaluwarsa)
* **Deskripsi:** Pusat informasi dan registrasi peserta didik baru yang dikendalikan penuh lewat pengaturan CMS.
* **Fitur Utama:**
  * **Pengaturan Tahun Ajaran Otomatis:** Tahun ajaran (misal: *T.A. 2027/2028*), jadwal gelombang pendaftaran, status gelombang (*Dibuka / Segera / Ditutup*), dan kuota kursi diatur dari satu variabel global di CMS.
  * **Timeline Alur Pendaftaran:** Visualisasi langkah 1 sampai 5 (Isi Formulir -> Verifikasi Berkas -> Observasi/Pemetaan -> Pengumuman -> Daftar Ulang).
  * **Unduh Brosur Digital:** Tombol unduh brosur PDF terbaru dengan satu klik.
  * **Formulir Pra-Pendaftaran Online:**
    * Input data calon siswa (Nama Lengkap, NIK, Tempat/Tanggal Lahir, Jenis Kelamin, Asal TK/RA).
    * Input data orang tua/wali (Nama Ayah/Ibu, Nomor WhatsApp aktif, Alamat lengkap).
    * Validasi input *real-time* (format nomor HP Indonesia, field wajib).
    * Setelah submit: menghasilkan **Nomor Registrasi Unik** dan tombol **"Konfirmasi ke Admin via WhatsApp"** yang otomatis mengirimkan ringkasan data pendaftaran ke nomor admin PPDB.
  * **Cek Status Pendaftaran:** Fitur pencarian sederhana menggunakan Nomor Registrasi / Nomor WhatsApp untuk melihat status berkas calon siswa.

### FR-08: Testimoni Orang Tua & FAQ (Pertanyaan Umum)
* **Deskripsi:** Menjawab keraguan umum calon wali murid sebelum mereka menghubungi admin.
* **Fitur Utama:**
  * Slider testimoni asli dari orang tua/wali murid kelas 1–6 atau alumni.
  * Accordion FAQ yang mencakup: *Jam masuk & pulang sekolah, ketersediaan antar-jemput/katering sehat, rincian transparansi biaya awal & SPP, syarat usia masuk kelas 1, dan program bagi siswa yang belum lancar membaca*.

### FR-09: Kontak, Lokasi & Integrasi WhatsApp
* **Deskripsi:** Memudahkan kunjungan survei lokasi (*school tour*) dan komunikasi cepat.
* **Fitur Utama:**
  * Embed Google Maps interaktif titik lokasi **MI Al-Khoriyah BANI YUSUF** + tombol *"Buka di Google Maps"*.
  * Informasi alamat lengkap, email resmi, jam pelayanan tata usaha, dan tautan media sosial (Instagram, YouTube, TikTok sekolah).
  * Tombol **"Jadwalkan Kunjungan Sekolah (School Tour)"** via WhatsApp.

---

## 6. Kebutuhan Non-Fungsional (Non-Functional Requirements)
1. **Performa:** Waktu muat awal (*First Contentful Paint*) < 1.8 detik pada jaringan 4G seluler; skor Google Lighthouse minimal **90** untuk *Performance*, *Accessibility*, *Best Practices*, dan *SEO*.
2. **Responsivitas:** Tampilan optimal pada ukuran layar mulai dari `360px` (ponsel kecil), `768px` (tablet), hingga `1440px+` (desktop).
3. **Keamanan:** Proteksi form pendaftaran menggunakan *rate limiting* dan CAPTCHA/Honeypot untuk mencegah spam; sanitasi seluruh input pengguna; protokol HTTPS wajib.
4. **Aksesibilitas (WCAG 2.1 AA):** Kontras warna teks memenuhi standar keterbacaan, seluruh gambar memiliki atribut `alt` deskriptif, dan navigasi mendukung keyboard.

---

## 7. Kriteria Penerimaan (Acceptance Criteria)
* Seluruh halaman dapat diakses tanpa error `404` atau `500` pada environment production Next.js.
* Pengubahan **Tahun Ajaran PPDB** di CMS langsung memperbarui seluruh label tahun ajaran di Header, Hero Section, dan Halaman PPDB secara serentak.
* Formulir pendaftaran PPDB berhasil menyimpan data, menampilkan nomor registrasi, dan membuka tautan WhatsApp dengan format pesan yang rapi dan terbaca.
* Tampilan mobile tidak memiliki *horizontal overflow* dan seluruh tombol utama memiliki area sentuh (*touch target*) minimal `44x44px`.