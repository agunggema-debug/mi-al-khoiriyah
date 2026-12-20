export type WaveStatus = "Dibuka" | "Segera" | "Ditutup";

export interface PpdbWave {
  id: string;
  nama: string;
  status: WaveStatus;
  jadwal: string;
  kuota: number;
  sisaKursi: number;
  keterangan: string;
}

export interface WartaArticle {
  slug: string;
  title: string;
  category: "prestasi" | "kegiatan" | "pengumuman" | "parenting";
  categoryLabel: string;
  excerpt: string;
  date: string;
  isoDate: string;
  author: string;
  image: string;
  readTime: string;
  content: string[];
}

export interface ProgramItem {
  id: string;
  title: string;
  shortTitle: string;
  desc: string;
  capaian: string;
  metode: string;
  image: string;
  accentColor: string;
  highlights: string[];
  capaianPerKelas: { kelas: string; target: string }[];
}

export interface FacilityItem {
  id: string;
  name: string;
  iconName: "building" | "landmark" | "trees" | "utensils" | "book" | "wifi" | "trophy" | "laptop" | "tv";
  kapasitas: string;
  desc: string;
  fitur: string[];
}

export interface EkstrakurikulerItem {
  id: string;
  name: string;
  kategori: string;
  desc: string;
  jadwal: string;
  target: string;
}

export interface TeacherItem {
  id: string;
  name: string;
  jabatan: string;
  mapel: string;
  pendidikan: string;
  pengalaman: string;
  initials: string;
  colorClass: string;
}

export const siteConfig = {
  namaSekolah: "MI AL-KHOIRIYAH BANI YUSUF",
  namaPendek: "MI AL-KHOIRIYAH",
  subNama: "BANI YUSUF",
  tagline: "Generasi Qur'ani, Berakhlak Mulia & Berprestasi",
  deskripsiSingkat:
    "MI AL-KHOIRIYAH BANI YUSUF di rancang dengan menggunakan kurikulum terpadu ( baik secara isi maupun metodenya ) yakni antara Kurikulum Kementrian Pendidikan Nasional dengan kurikulum Kementrian Agama Serta Kurikulum ciri khas Yayasan.",
  akreditasi: "Terakreditasi A",
  akreditasiDetail: "Peringkat A (Unggul) - BAN-S/M",
  kurikulum: "Kurikulum Kemenag & Merdeka",
  npsn: "60708912",
  nsm: "111232170045",
  yayasan: "Yayasan AL-KHOIRIYAH BANI YUSUF Batujajar",
  tahunBerdiri: 2008,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://mialkhoiriyah.sch.id",
  kontak: {
    alamat: "Jl. Selacau No.24, Kp. Sinarmukti RT.03, RW.04 Ds. Selacau Kec. Batujajar Kab. Bandung Barat",
    alamatSingkat: "Jl. Selacau No.24, Ds. Selacau, Kec. Batujajar, Kab. Bandung Barat",
    telepon: "089605307659",
    teleponHref: "tel:089605307659",
    whatsapp: "6289605307659",
    email: "info@mialkhoiriyah.sch.id",
    jamOperasional: "Senin - Jum'at: 07.00 - 15.00 WIB",
    jamSabtu: "Pendaftaran PPDB: Senin - Jum'at (08.00 - 14.00 WIB)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Jl.+Selacau+No.24,+Selacau,+Batujajar,+Kabupaten+Bandung+Barat,+Jawa+Barat&output=embed",
    mapsDirectUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Selacau+No.24,+Selacau,+Batujajar,+Kabupaten+Bandung+Barat,+Jawa+Barat",
  },
  sosialMedia: [
    { name: "Instagram", label: "IG", href: "https://instagram.com/mialkhoiriyah.baniyusuf" },
    { name: "YouTube", label: "YT", href: "https://youtube.com/@mialkhoiriyahbaniyusuf" },
    { name: "TikTok", label: "TT", href: "https://tiktok.com/@mialkhoiriyah.baniyusuf" },
    { name: "Facebook", label: "FB", href: "https://facebook.com/mialkhoriyahbaniyusuf" },
  ],
  ppdb: {
    tahunAjaran: process.env.NEXT_PUBLIC_PPDB_TAHUN_AJARAN || "2027/2028",
    statusGlobal: "Dibuka" as WaveStatus,
    brosurUrl: "/docs/brosur-ppdb-mi-alkhoiriyah.pdf",
    jadwalPendaftaran: {
      hariJam: "Senin - Jum'at (08.00 - 14.00 WIB)",
      tempat: "Jl. Selacau No.24, Kp. Sinarmukti RT.03, RW.04 Ds. Selacau Kec. Batujajar Kab. Bandung Barat",
      narahubung: [
        {
          label: "Narahubung PPDB 1",
          display: "0853-1610-6106",
          tel: "085316106106",
          whatsapp: "6285316106106",
        },
        {
          label: "Narahubung PPDB 2",
          display: "0831-1468-4073",
          tel: "083114684073",
          whatsapp: "6283114684073",
        },
      ],
    },
    gelombang: [
      {
        id: "gel-1",
        nama: "Gelombang 1 (Early Bird)",
        status: "Dibuka" as WaveStatus,
        jadwal: "01 Des 2026 - 31 Jan 2027",
        kuota: 50,
        sisaKursi: 18,
        keterangan: "Gratis biaya formulir & potongan dana pengembangan",
      },
      {
        id: "gel-2",
        nama: "Gelombang 2 (Reguler)",
        status: "Segera" as WaveStatus,
        jadwal: "01 Feb 2027 - 31 Mar 2027",
        kuota: 40,
        sisaKursi: 40,
        keterangan: "Pendaftaran reguler siswa baru & pindahan",
      },
      {
        id: "gel-3",
        nama: "Gelombang 3 (Akhir)",
        status: "Ditutup" as WaveStatus,
        jadwal: "01 Apr 2027 - 31 Mei 2027",
        kuota: 30,
        sisaKursi: 30,
        keterangan: "Dibuka apabila kuota kursi masih tersedia",
      },
    ] satisfies PpdbWave[],
    alurPendaftaran: [
      {
        step: 1,
        judul: "Isi Formulir Online",
        deskripsi: "Lengkapi formulir pra-pendaftaran siswa dan orang tua secara daring untuk mendapatkan nomor registrasi.",
      },
      {
        step: 2,
        judul: "Verifikasi Berkas",
        deskripsi: "Serahkan fotokopi Akta Kelahiran, Kartu Keluarga, KTP orang tua, dan pas foto ke panitia atau via WhatsApp.",
      },
      {
        step: 3,
        judul: "Observasi & Pemetaan",
        deskripsi: "Pemetaan kesiapan belajar, motorik, dan pengenalan huruf hijaiyah secara ramah anak tanpa tes calistung berat.",
      },
      {
        step: 4,
        judul: "Pengumuman Hasil",
        deskripsi: "Hasil pemetaan diumumkan maksimal 3 hari kerja melalui portal Cek Status dan WhatsApp resmi madrasah.",
      },
      {
        step: 5,
        judul: "Daftar Ulang",
        deskripsi: "Penyelesaian administrasi daftar ulang, pengukuran seragam madrasah, dan orientasi wali murid baru.",
      },
    ],
    syaratPendaftaran: [
      "Mengisi Formulir Pendaftaran.",
      "Fotocopy Akta Kelahiran dan Kartu Keluarga.",
      "Pas Foto 3x4 (4 Lembar).",
      "Fotocopy Kartu KIP/KPS/PKH ( jika ada).",
      "Fotocopy Ijazah RA/TK (2 Lembar).",
      "Fotocopy Raport di legalisir dan surat pindah ( bagi siswa pindahan ).",
    ],
    rincianBiaya: [
      { item: "Formulir & Observasi Kesiapan Belajar", nominal: "Rp 150.000", catatan: "Gratis di Gelombang 1" },
      { item: "Dana Pengembangan Sarana & Pendidikan", nominal: "Rp 2.400.000", catatan: "Dapat diangsur 3x" },
      { item: "Seragam Lengkap (4 Stel) & Buku Paket", nominal: "Rp 1.150.000", catatan: "Seragam nasional, batik, pramuka, olahraga" },
      { item: "SPP Bulanan", nominal: "Rp 225.000 / bulan", catatan: "Sudah termasuk program tahfidz & ekstrakurikuler wajib" },
    ],
  },
};

export function getWhatsAppUrl(customMessage?: string) {
  return getWhatsAppUrlForNumber(siteConfig.kontak.whatsapp, customMessage);
}

export function getWhatsAppUrlForNumber(whatsappNumber: string, customMessage?: string) {
  const defaultMsg = `Assalamualaikum Warahmatullahi Wabarakatuh, saya ingin bertanya mengenai informasi dan PPDB ${siteConfig.namaSekolah} T.A. ${siteConfig.ppdb.tahunAjaran}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage || defaultMsg)}`;
}

export const statsData = [
  {
    id: "siswa",
    label: "Siswa Aktif",
    target: 520,
    suffix: "+",
    sublabel: "Kelas 1 - 6 dalam 18 rombel",
    color: "text-emerald-700",
    bgClass: "bg-emerald-50 border-emerald-100",
  },
  {
    id: "guru",
    label: "Pendidik & Staf",
    target: 45,
    suffix: "+",
    sublabel: "96% Kualifikasi S1 & S2",
    color: "text-amber-700",
    bgClass: "bg-amber-50 border-amber-100",
  },
  {
    id: "pengabdian",
    label: "Tahun Pengabdian",
    target: 18,
    suffix: "+",
    sublabel: "Berdiri sejak tahun 2008",
    color: "text-emerald-700",
    bgClass: "bg-emerald-50 border-emerald-100",
  },
  {
    id: "prestasi",
    label: "Prestasi Madrasah",
    target: 120,
    suffix: "+",
    sublabel: "Akademik, Tahfidz & Seni",
    color: "text-amber-700",
    bgClass: "bg-amber-50 border-amber-100",
  },
];

export const principalGreeting = {
  nama: "Ustadzah Aisyah Nurhayati, S.Pd.I., M.Pd.",
  jabatan: "Kepala Madrasah MI AL-KHOIRIYAH BANI YUSUF",
  foto: "/images/kepala-madrasah.png",
  kutipan: "Pendidikan dasar bukan hanya soal nilai angka, melainkan menanamkan cinta Al-Qur'an, adab mulia, dan rasa ingin tahu sepanjang hayat.",
  sambutan: [
    "Assalamu'alaikum Warahmatullahi Wabarakatuh. Selamat datang di portal resmi MI AL-KHOIRIYAH BANI YUSUF. Kami percaya bahwa usia madrasah ibtidaiyah adalah masa keemasan pembentukan karakter, kecerdasan spiritual, dan pondasi akademik ananda.",
    "Melalui sinergi Kurikulum Kemenag dan Kurikulum Merdeka, pembiasaan shalat berjamaah, tahfidz bertahap, serta komunikasi intensif antara guru dan wali murid, kami berkomitmen menghadirkan rumah kedua yang aman, hangat, dan membanggakan bagi setiap anak.",
  ],
};

export const teachersData: TeacherItem[] = [
  {
    id: "aisyah",
    name: "Ustadzah Aisyah Nurhayati, S.Pd.I., M.Pd.",
    jabatan: "Kepala Madrasah",
    mapel: "Manajemen Pendidikan & PAI",
    pendidikan: "S2 Pendidikan Islam - UIN Sunan Gunung Djati",
    pengalaman: "16 tahun mengabdi",
    initials: "AN",
    colorClass: "bg-emerald-700 text-white",
  },
  {
    id: "rudi",
    name: "Bapak Rudi Hartono, S.Pd., Gr.",
    jabatan: "Wakil Kepala Kurikulum",
    mapel: "Matematika & Pembina Olimpiade",
    pendidikan: "S1 Pendidikan Matematika - UPI Bandung",
    pengalaman: "12 tahun mengajar",
    initials: "RH",
    colorClass: "bg-amber-600 text-white",
  },
  {
    id: "siti",
    name: "Ustadzah Siti Rahayu, S.Pd.",
    jabatan: "Koordinator Kelas Rendah (1-3)",
    mapel: "Tematik & Literasi Awal",
    pendidikan: "S1 PGMI - UIN Sunan Gunung Djati",
    pengalaman: "10 tahun mengajar",
    initials: "SR",
    colorClass: "bg-emerald-600 text-white",
  },
  {
    id: "ahmad",
    name: "Ustadz Ahmad Fuadi, S.Pd.I., Al-Hafidz",
    jabatan: "Koordinator Tahfidz & Keagamaan",
    mapel: "Al-Qur'an Hadits & Tahfidz",
    pendidikan: "S1 Ilmu Al-Qur'an & Tafsir",
    pengalaman: "9 tahun membina tahfidz",
    initials: "AF",
    colorClass: "bg-emerald-800 text-white",
  },
  {
    id: "fatimah",
    name: "Ustadzah Fatimah Az-Zahra, S.Pd.",
    jabatan: "Wali Kelas 5 & Pembina KIR",
    mapel: "IPAS & Sains Terapan",
    pendidikan: "S1 Pendidikan IPA - Universitas Negeri Jakarta",
    pengalaman: "8 tahun mengajar",
    initials: "FA",
    colorClass: "bg-amber-700 text-white",
  },
  {
    id: "husna",
    name: "Miss Nadia Husna, S.Pd.",
    jabatan: "Koordinator Dwi-Bahasa",
    mapel: "Bahasa Inggris & Bahasa Arab",
    pendidikan: "S1 Pendidikan Bahasa Inggris",
    pengalaman: "7 tahun mengajar",
    initials: "NH",
    colorClass: "bg-emerald-600 text-white",
  },
];

export const programData: ProgramItem[] = [
  {
    id: "tahfidz",
    title: "Program Tahfidz & Keagamaan",
    shortTitle: "Tahfidz & Keagamaan",
    desc: "Pembinaan baca-tulis Al-Qur'an, tahsin tartil, dan hafalan bertahap dengan bimbingan ustadz/ustadzah bersertifikat.",
    capaian: "Target hafalan minimal 3 Juz (Juz 30, 29, dan surat pilihan) serta bacaan tartil saat lulus kelas 6.",
    metode: "Metode Ummi / Tilawati klasikal & setoran talaqqi harian (Murojaah pagi).",
    image: "/images/kegiatan-tahfidz.png",
    accentColor: "bg-emerald-700",
    highlights: ["Talaqqi harian 30 menit", "Ujian munaqosyah terbuka", "Wisuda Tahfidz tahunan"],
    capaianPerKelas: [
      { kelas: "Kelas 1", target: "Jilid 1-3 tartil, hafal An-Nas s.d. Al-Zalzalah & doa harian." },
      { kelas: "Kelas 2", target: "Lancar membaca Al-Qur'an dasar, hafal Al-Bayyinah s.d. Ad-Dhuha." },
      { kelas: "Kelas 3", target: "Khatam Juz 30 (An-Naba s.d. An-Nas) dengan tajwid dasar." },
      { kelas: "Kelas 4", target: "Murojaah Juz 30 & hafalan surat pilihan (Al-Mulk, Al-Waqi'ah)." },
      { kelas: "Kelas 5", target: "Hafalan Juz 29 paruh pertama (Al-Mulk s.d. Nuh) & tartil." },
      { kelas: "Kelas 6", target: "Khatam Juz 29 & 30 + persiapan Munaqosyah Tahfidz." },
    ],
  },
  {
    id: "akademik",
    title: "Akademik & Dwi-Bahasa",
    shortTitle: "Akademik & Dwi-Bahasa",
    desc: "Integrasi Kurikulum Kemenag dan Kurikulum Merdeka berbasis proyek (P5RA) dengan pembiasaan kosakata Bahasa Arab dan Inggris.",
    capaian: "Penguasaan literasi, numerasi, sains terapan, serta kesiapan masuk SMP/MTs unggulan.",
    metode: "Pembelajaran aktif, Inquiry-Based Learning, klinik belajar, dan pembiasaan bilingual harian.",
    image: "/images/hero-madrasah.png",
    accentColor: "bg-amber-600",
    highlights: ["Klinik baca & berhitung kelas awal", "English & Arabic Day", "Pembinaan KSM & Olimpiade"],
    capaianPerKelas: [
      { kelas: "Kelas 1", target: "Lancar membaca, menulis, berhitung dasar, dan 50 kosakata Arab-Inggris." },
      { kelas: "Kelas 2", target: "Memahami teks bacaan sederhana, penjumlahan-perkalian, dialog dasar." },
      { kelas: "Kelas 3", target: "Penguatan numerasi, proyek sains alam sekitar, dan percakapan tematik." },
      { kelas: "Kelas 4", target: "Penalaran kritis berbasis proyek, presentasi kelas dwibahasa sederhana." },
      { kelas: "Kelas 5", target: "Pemecahan masalah HOTS, literasi digital dasar, dan karya ilmiah mini." },
      { kelas: "Kelas 6", target: "Pemantapan asesmen akhir madrasah & persiapan seleksi SMP/MTs favorit." },
    ],
  },
  {
    id: "karakter",
    title: "Pembiasaan Karakter & Adab",
    shortTitle: "Karakter & Adab",
    desc: "Membentuk kepribadian muslim yang santun kepada orang tua dan guru, disiplin, jujur, serta peduli sesama.",
    capaian: "Siswa terbiasa shalat wajib tepat waktu, beradab Islami di rumah dan sekolah, serta mandiri.",
    metode: "Keteladanan guru (Uswah Hasanah), pembiasaan harian terpantau, dan buku penghubung orang tua.",
    image: "/images/kegiatan-tahfidz.png",
    accentColor: "bg-emerald-600",
    highlights: ["Shalat Dhuha & Dzuhur berjamaah", "5S (Senyum, Salam, Sapa, Sopan, Santun)", "Buku pantau adab bersama wali"],
    capaianPerKelas: [
      { kelas: "Kelas 1", target: "Adab masuk kelas, doa sebelum belajar, merapikan perlengkapan pribadi." },
      { kelas: "Kelas 2", target: "Praktik wudhu & gerakan shalat tertib, jujur, dan gemar berbagi." },
      { kelas: "Kelas 3", target: "Tertib shalat Dhuha & Dzuhur berjamaah serta adab berbicara santun." },
      { kelas: "Kelas 4", target: "Tanggung jawab piket kelas, kepedulian lingkungan, dan infaq Jumat." },
      { kelas: "Kelas 5", target: "Kepemimpinan dalam kelompok belajar dan empati sosial." },
      { kelas: "Kelas 6", target: "Menjadi teladan (kakak asuh) bagi adik kelas dan siap baligh beradab." },
    ],
  },
  {
    id: "ekskul",
    title: "Ekstrakurikuler Bakat & Minat",
    shortTitle: "Ekstrakurikuler",
    desc: "Wadah menyalurkan potensi non-akademik dan keagamaan siswa melalui 7 pilihan ekskul unggulan: Tahfidz, Tari Jaipongan, Renang, Hadroh, Matematika, Karate, dan Volleyball.",
    capaian: "Menumbuhkan percaya diri, kebugaran jasmani, kreativitas seni budaya, serta prestasi lomba tingkat kecamatan hingga kabupaten.",
    metode: "Pelatihan rutin terjadwal bersama pembina dan pelatih berpengalaman serta pentas kreasi semester.",
    image: "/images/hero-madrasah.png",
    accentColor: "bg-amber-700",
    highlights: ["Tahfidz & Hadroh", "Tari Jaipongan & Matematika", "Renang, Karate & Volleyball"],
    capaianPerKelas: [
      { kelas: "Kelas 1", target: "Pengenalan bakat dasar melalui Tahfidz, gerak tari, renang dasar, dan motorik olahraga." },
      { kelas: "Kelas 2", target: "Melatih keberanian dan koordinasi melalui Hadroh, Karate dasar, serta permainan Matematika." },
      { kelas: "Kelas 3", target: "Pemilihan peminatan aktif: Tari Jaipongan, Hadroh, Karate, Renang, atau Volleyball." },
      { kelas: "Kelas 4", target: "Pendalaman teknik cabang olahraga, seni budaya Sunda, dan pembinaan Olimpiade Matematika." },
      { kelas: "Kelas 5", target: "Pengembangan tim inti lomba Tahfidz, KSM Matematika, Karate, dan turnamen Volleyball." },
      { kelas: "Kelas 6", target: "Pemantapan portofolio prestasi serta penampilan puncak Tari Jaipongan dan Hadroh madrasah." },
    ],
  },
];

export const ekstrakurikulerData: EkstrakurikulerItem[] = [
  {
    id: "tahfidz",
    name: "Tahfidz",
    kategori: "Keagamaan",
    desc: "Pembinaan intensif hafalan Al-Qur'an, perbaikan makharijul huruf, serta persiapan musabaqah hifdzil Qur'an.",
    jadwal: "Rutin Pekan & Pagi",
    target: "Hafalan Juz 30 & Surat Pilihan",
  },
  {
    id: "tari-jaipongan",
    name: "Tari Jaipongan",
    kategori: "Seni & Budaya",
    desc: "Pelestarian seni tari tradisional Jawa Barat untuk melatih kelenturan gerak, irama, serta percaya diri di panggung.",
    jadwal: "Latihan Pekan",
    target: "Pentas Seni & Festival Budaya",
  },
  {
    id: "renang",
    name: "Renang",
    kategori: "Olahraga Air",
    desc: "Latihan teknik dasar berenang, pernapasan, serta keselamatan di air dengan pendampingan instruktur berpengalaman.",
    jadwal: "Terjadwal Berkala",
    target: "Kebugaran & Teknik Gaya Renang",
  },
  {
    id: "hadroh",
    name: "Hadroh",
    kategori: "Seni Islami",
    desc: "Seni musik rebana dan shalawat untuk menumbuhkan kecintaan kepada Rasulullah SAW serta kekompakan tim.",
    jadwal: "Latihan Pekan",
    target: "Tim Shalawat Acara Madrasah",
  },
  {
    id: "matematika",
    name: "Matematika",
    kategori: "Akademik & Sains",
    desc: "Klub pendalaman logika berhitung cepat, pemecahan masalah HOTS, dan persiapan Kompetisi Sains Madrasah (KSM).",
    jadwal: "Latihan Pekan",
    target: "Olimpiade & KSM Matematika",
  },
  {
    id: "karate",
    name: "Karate",
    kategori: "Bela Diri",
    desc: "Pendidikan bela diri untuk melatih kedisiplinan, fokus, ketangkasan fisik, serta pengendalian diri yang sportif.",
    jadwal: "Latihan Pekan",
    target: "Kenaikan Sabuk & Kejuaraan",
  },
  {
    id: "volleyball",
    name: "Volleyball",
    kategori: "Olahraga Tim",
    desc: "Latihan teknik passing, servis, dan kerja sama tim bola voli di lapangan olahraga madrasah.",
    jadwal: "Latihan Pekan",
    target: "Sportivitas & Turnamen Pelajar",
  },
];

export const facilitiesData: FacilityItem[] = [
  {
    id: "gedung-sekolah",
    name: "Gedung Sekolah",
    iconName: "building",
    kapasitas: "Ruang Belajar Nyaman",
    desc: "Bangunan gedung madrasah yang kokoh, bersih, terang, dan tertata rapi untuk menunjang kenyamanan kegiatan belajar mengajar.",
    fitur: ["Ruang kelas kondusif", "Pencahayaan & sirkulasi sehat", "Lingkungan tertata rapi"],
  },
  {
    id: "sarana-ibadah",
    name: "Sarana Ibadah",
    iconName: "landmark",
    kapasitas: "Ibadah & Tahfidz",
    desc: "Mushola dan sarana ibadah yang bersih dan nyaman untuk pembiasaan shalat Dhuha, Dzuhur berjamaah, serta kegiatan tahfidz siswa.",
    fitur: ["Shalat berjamaah rutin", "Tempat wudhu memadai", "Kegiatan keagamaan harian"],
  },
  {
    id: "tempat-bermain",
    name: "Tempat Bermain",
    iconName: "trees",
    kapasitas: "Area Ramah Anak",
    desc: "Area bermain anak yang aman dan edukatif untuk mendukung perkembangan motorik serta interaksi sosial siswa saat jam istirahat.",
    fitur: ["Permainan edukatif anak", "Area aman terpantau guru", "Lingkungan bersih & asri"],
  },
  {
    id: "kantin",
    name: "Kantin",
    iconName: "utensils",
    kapasitas: "Jajanan Bersih & Halal",
    desc: "Kantin madrasah yang menyediakan makanan dan minuman sehat, higienis, serta terjamin kehalalannya bagi seluruh siswa.",
    fitur: ["Makanan higienis & halal", "Area makan tertib", "Harga ramah pelajar"],
  },
  {
    id: "perpustakaan",
    name: "Perpustakaan",
    iconName: "book",
    kapasitas: "Pojok Literasi Siswa",
    desc: "Ruang baca dengan koleksi buku pelajaran, buku cerita Islami, dan pengetahuan umum untuk menumbuhkan minat baca sejak dini.",
    fitur: ["Koleksi buku pelajaran & cerita", "Ruang baca tenang", "Layanan peminjaman siswa"],
  },
  {
    id: "free-wifi",
    name: "Free Wifi Hotspot Area",
    iconName: "wifi",
    kapasitas: "Akses Internet Madrasah",
    desc: "Jaringan Wi-Fi hotspot area di lingkungan sekolah untuk mendukung akses pembelajaran digital guru dan kebutuhan asesmen.",
    fitur: ["Jangkauan area belajar", "Mendukung pembelajaran digital", "Akses aman terkontrol"],
  },
  {
    id: "lapangan-olahraga",
    name: "Lapangan Olahraga",
    iconName: "trophy",
    kapasitas: "Area Aktivitas Luar Ruang",
    desc: "Lapangan serbaguna untuk pelajaran PJOK, upacara bendera, latihan ekstrakurikuler Volleyball, Karate, serta kegiatan kesiswaan.",
    fitur: ["Pelajaran olahraga & senam", "Latihan Volleyball & Karate", "Kegiatan upacara & apel pagi"],
  },
  {
    id: "lcd-komputer",
    name: "LCD Proyektor dan Komputer",
    iconName: "laptop",
    kapasitas: "Sarana Multimedia",
    desc: "Perangkat LCD proyektor dan komputer untuk pembelajaran interaktif, literasi TIK dasar, serta pelaksanaan asesmen berbasis komputer.",
    fitur: ["Presentasi kelas interaktif", "Praktik komputer dasar", "Pendukung asesmen digital"],
  },
  {
    id: "smart-tv",
    name: "Smart TV",
    iconName: "tv",
    kapasitas: "Media Audio Visual",
    desc: "Fasilitas Smart TV sebagai media pembelajaran audio-visual modern untuk menayangkan materi edukatif, video sains, dan murattal Al-Qur'an.",
    fitur: ["Tampilan visual jernih", "Media video pembelajaran", "Mendukung kelas interaktif"],
  },
];

export const wartaCategories = [
  { id: "all", label: "Semua" },
  { id: "prestasi", label: "Prestasi Siswa" },
  { id: "kegiatan", label: "Kegiatan Madrasah" },
  { id: "pengumuman", label: "Pengumuman" },
  { id: "parenting", label: "Artikel Parenting" },
] as const;

export const wartaData: WartaArticle[] = [
  {
    slug: "prestasi-olimpiade-matematika-2027",
    title: "Siswa MI AL-KHOIRIYAH Raih Juara 1 Olimpiade Matematika Tingkat Kabupaten",
    category: "prestasi",
    categoryLabel: "Prestasi Siswa",
    excerpt: "Siswa kelas 6 MI AL-KHOIRIYAH BANI YUSUF berhasil meraih Juara 1 dalam Kompetisi Sains & Matematika Madrasah tingkat kabupaten.",
    date: "14 Desember 2026",
    isoDate: "2026-12-14",
    author: "Tim Humas MI AL-KHOIRIYAH",
    image: "/images/hero-madrasah.png",
    readTime: "3 menit baca",
    content: [
      "Alhamdulillah, siswa kelas 6 MI AL-KHOIRIYAH BANI YUSUF, Ahmad Fauzi, berhasil meraih Juara 1 pada ajang Olimpiade Matematika Tingkat Kabupaten yang diikuti oleh 25 madrasah dan sekolah dasar.",
      "Keberhasilan ini merupakan buah dari pembinaan rutin di Klub Olimpiade Madrasah yang dibimbing langsung oleh Bapak Rudi Hartono, S.Pd., Gr., serta dukungan penuh dari orang tua di rumah.",
      "Kepala Madrasah, Ustadzah Aisyah Nurhayati, M.Pd., menyampaikan apresiasi kepada seluruh siswa dan guru pembimbing. Menurut beliau, pendekatan pembelajaran aktif dan logika numerasi yang diterapkan sejak kelas awal terbukti menumbuhkan kepercayaan diri siswa dalam memecahkan soal penalaran.",
      "Semoga prestasi ini menginspirasi siswa lainnya untuk terus bersemangat dalam belajar, rendah hati, dan mengintegrasikan ilmu pengetahuan dengan akhlak mulia.",
    ],
  },
  {
    slug: "wisuda-tahfidz-dan-munaqosyah-juz-30",
    title: "Munaqosyah & Apresiasi Tahfidz Juz 30 Semester Ganjil",
    category: "kegiatan",
    categoryLabel: "Kegiatan Madrasah",
    excerpt: "Sebanyak 86 siswa kelas 3 hingga kelas 6 mengikuti uji publik hafalan Al-Qur'an Juz 30 dan surat pilihan bersama orang tua.",
    date: "10 Desember 2026",
    isoDate: "2026-12-10",
    author: "Koordinator Tahfidz",
    image: "/images/kegiatan-tahfidz.png",
    readTime: "4 menit baca",
    content: [
      "Suasana haru dan bangga menyelimuti Mushola AL-KHOIRIYAH saat digelarnya Munaqosyah Tahfidz Semester Ganjil. Kegiatan ini dihadiri langsung oleh para wali murid untuk menyaksikan kemampuan hafalan putra-putrinya.",
      "Setiap peserta diuji kelancaran hafalan, makharijul huruf, serta hukum tajwid dasar oleh tim penguji internal. Hal ini memastikan kualitas bacaan siswa tidak hanya hafal, tetapi juga tartil dan benar sesuai kaidah.",
      "Program setoran talaqqi 30 menit sebelum pelajaran dimulai menjadi kunci konsistensi anak-anak dalam menjaga hafalan tanpa merasa terbebani.",
    ],
  },
  {
    slug: "penerimaan-siswa-baru-tahun-2027",
    title: `Penerimaan Peserta Didik Baru (PPDB) T.A. ${process.env.NEXT_PUBLIC_PPDB_TAHUN_AJARAN || "2027/2028"} Resmi Dibuka`,
    category: "pengumuman",
    categoryLabel: "Pengumuman",
    excerpt: "Pendaftaran Gelombang 1 dibuka dengan kuota terbatas 50 kursi serta kemudahan pra-pendaftaran online dan konsultasi langsung.",
    date: "1 Desember 2026",
    isoDate: "2026-12-01",
    author: "Panitia PPDB",
    image: "/images/hero-madrasah.png",
    readTime: "3 menit baca",
    content: [
      "MI AL-KHOIRIYAH BANI YUSUF resmi membuka Penerimaan Peserta Didik Baru (PPDB) Gelombang 1 untuk Tahun Ajaran baru. Orang tua kini dapat melakukan pra-pendaftaran secara online langsung melalui menu PPDB di website ini.",
      "Pada Gelombang 1, panitia memberikan fasilitas gratis biaya formulir serta kesempatan penjadwalan School Tour agar ayah dan bunda dapat meninjau langsung ruang kelas, mushola, perpustakaan, serta berdiskusi dengan guru.",
      "Calon peserta didik baru dipersyaratkan berusia minimal 6 tahun pada bulan Juli tahun ajaran berjalan. Observasi kesiapan belajar dilakukan dengan pendekatan ramah anak tanpa tes calistung yang memberatkan.",
    ],
  },
  {
    slug: "tips-belajar-quran-untuk-anak",
    title: "5 Tips Membiasakan Anak Mencintai Al-Qur'an di Rumah",
    category: "parenting",
    categoryLabel: "Artikel Parenting",
    excerpt: "Panduan praktis bagi orang tua untuk mendampingi anak murojaah dengan suasana hangat, konsisten, dan tanpa paksaan.",
    date: "25 November 2026",
    isoDate: "2026-11-25",
    author: "Tim Bimbingan & Konseling",
    image: "/images/kegiatan-tahfidz.png",
    readTime: "5 menit baca",
    content: [
      "Membentuk kebiasaan mencintai Al-Qur'an pada anak usia 6–12 tahun membutuhkan keteladanan dan suasana hati yang gembira. Anak akan jauh lebih mudah meniru orang tua yang rutin membaca Al-Qur'an setiap hari.",
      "Pertama, tetapkan waktu tetap yang singkat namun konsisten, misalnya 10–15 menit setelah shalat Maghrib. Kedua, berikan apresiasi tulus atas usaha anak, bukan semata-mata hasil hafalan.",
      "Ketiga, gunakan media audio murottal saat perjalanan atau menjelang tidur. Keempat, komunikasikan perkembangan anak dengan guru tahfidz melalui buku penghubung madrasah agar pembinaan di sekolah dan rumah sejalan.",
    ],
  },
];

export const agendaRutinMadrasah = [
  {
    hari: "Setiap Pagi (07:00 - 07:30)",
    kegiatan: "Penyambutan 5S, Shalat Dhuha & Murojaah Tahfidz Pagi",
    lokasi: "Mushola & Halaman Madrasah",
  },
  {
    hari: "Setiap Jumat",
    kegiatan: "Jumat Berkah, Pembacaan Asmaul Husna & Infaq Sosial Siswa",
    lokasi: "Mushola AL-KHOIRIYAH",
  },
  {
    hari: "Jadwal Ekstrakurikuler",
    kegiatan: "Ekstrakurikuler Tahfidz, Tari Jaipongan, Renang, Hadroh, Matematika, Karate & Volleyball",
    lokasi: "Area Madrasah & Lapangan",
  },
  {
    hari: "Akhir Bulan",
    kegiatan: "Laporan Perkembangan Adab & Akademik ke Orang Tua",
    lokasi: "Komunikasi Wali Kelas - Orang Tua",
  },
];

export const testimonialsData = [
  {
    id: "t1",
    nama: "Ibu Hj. Rahmawati",
    peran: "Wali Murid Kelas 4 & Alumni Orang Tua",
    kutipan: "Anak saya jadi jauh lebih tertib shalatnya tanpa disuruh berkali-kali. Guru-gurunya sangat sabar dan komunikatif memberi kabar perkembangan anak setiap pekan.",
    rating: 5,
  },
  {
    id: "t2",
    nama: "Bapak Hendra Wijaya",
    peran: "Wali Murid Kelas 2",
    kutipan: "Awal masuk kelas 1 anak kami belum lancar membaca. Berkat klinik literasi dan pendampingan guru kelas yang telaten, dalam satu semester sudah lancar membaca dan hafal banyak surat pendek.",
    rating: 5,
  },
  {
    id: "t3",
    nama: "Ibu Nurul Hidayah, S.KM.",
    peran: "Wali Murid Kelas 6",
    kutipan: "Lingkungannya bersih, aman saat jam antar-jemput, dan perpaduan ilmu agama serta akademiknya sangat seimbang. Anak kami siap percaya diri melangkah ke jenjang MTs unggulan.",
    rating: 5,
  },
];

export const faqData = [
  {
    question: "Pukul berapa jam masuk dan pulang sekolah di MI AL-KHOIRIYAH BANI YUSUF?",
    answer:
      "Kegiatan belajar dimulai pukul 07:00 WIB dengan pembiasaan shalat Dhuha dan murojaah pagi. Kepulangan untuk Kelas 1–2 pukul 12:30 WIB (setelah shalat Dzuhur berjamaah), sedangkan Kelas 3–6 pukul 14:00 WIB (Senin–Kamis) dan 11:30 WIB pada hari Jumat.",
  },
  {
    question: "Apakah tersedia layanan katering sehat atau antar-jemput siswa?",
    answer:
      "Ya, madrasah bekerja sama dengan katering sehat internal yang menu makan siangnya higienis, bergizi, dan halal (opsional bagi orang tua). Untuk antar-jemput, tersedia layanan mitra jemputan resmi yang terkoordinasi dengan sistem kartu jemput madrasah.",
  },
  {
    question: "Bagaimana transparansi rincian biaya awal dan SPP bulanan?",
    answer:
      "Seluruh komponen biaya disampaikan secara terbuka sejak awal pendaftaran (tanpa pungutan mendadak). Dana pengembangan sebesar Rp 2.400.000 dapat diangsur hingga 3 kali, sedangkan SPP bulanan Rp 225.000 sudah mencakup program tahfidz dan ekstrakurikuler wajib.",
  },
  {
    question: "Apa syarat usia masuk Kelas 1 MI Al-Khoiriyah BANI YUSUF?",
    answer:
      "Sesuai ketentuan Kementerian Agama, calon peserta didik kelas 1 berusia minimal 6 tahun pada tanggal 1 Juli tahun ajaran berjalan (prioritas 7 tahun). Pendaftar usia 5 tahun 6 bulan–5 tahun 11 bulan dapat dipertimbangkan berdasarkan hasil observasi kesiapan psikologis.",
  },
  {
    question: "Bagaimana jika calon siswa belum lancar membaca, menulis, atau berhitung (calistung)?",
    answer:
      "Tidak perlu khawatir. Observasi PPDB bukanlah tes kelulusan calistung, melainkan pemetaan awal. Bagi siswa kelas 1 yang belum lancar membaca, madrasah menyediakan program Klinik Literasi & Pendampingan Bertahap tanpa biaya tambahan.",
  },
];
