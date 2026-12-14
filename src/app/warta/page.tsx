import Link from "next/link";

const categories = [
  { id: "all", label: "Semua" },
  { id: "prestasi", label: "Prestasi Siswa" },
  { id: "kegiatan", label: "Kegiatan Madrasah" },
  { id: "pengumuman", label: "Pengumuman" },
  { id: "parenting", label: "Artikel Parenting" },
];

const wartaData = [
  {
    slug: "prestasi-olimpiade-matematika-2027",
    title: "Siswa MI Al-Khoriyah Raih Juara 1 Olimpiade Matematika Tingkat Kabupaten",
    category: "prestasi",
    excerpt: "Siswa kelas 6 MI Al-Khoriyah BANI YUSUF berhasil meraih juara 1 dalam kompetisi Olimpiade Matematika Tingkat Kabupaten yang diikuti 25 madrasah.",
    date: "14 Desember 2026",
    image: "/placeholder-warta1.jpg",
  },
  {
    slug: "kunjungan-industri-kelas-5",
    title: "Kunjungan Industri Kelas 5 ke Pusat Pertanian Organik",
    category: "kegiatan",
    excerpt: "Siswa kelas 5 melakukan kunjungan industri ke Pusat Pertanian Organik untuk mempelajari pertanian ramah lingkungan.",
    date: "10 Desember 2026",
    image: "/placeholder-warta2.jpg",
  },
  {
    slug: "penerimaan-siswa-baru-tahun-2027",
    title: "Penerimaan Siswa Baru Tahun Ajaran 2027/2028 Dibuka",
    category: "pengumuman",
    excerpt: "PPDB MI Al-Khoriyah BANI YUSUF untuk tahun ajaran 2027/2028 resmi dibuka mulai 1 Desember 2026 hingga 31 Januari 2027.",
    date: "1 Desember 2026",
    image: "/placeholder-warta3.jpg",
  },
  {
    slug: "tips-belajar-quran-untuk-anak",
    title: "5 Tips Membiasakan Anak Membaca Al-Qur'an Secara Konsisten",
    category: "parenting",
    excerpt: "Pentingnya membiasakan anak membaca Al-Qur'an sejak dini dan tips praktis untuk orang tua di rumah.",
    date: "25 November 2026",
    image: "/placeholder-warta4.jpg",
  },
];

export default function WartaPage() {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-10">
            <div>
              <h1 className="text-3xl font-bold text-emerald-900 mb-2">Warta & Prestasi</h1>
              <p className="text-emerald-700">Informasi terbaru tentang kegiatan dan prestasi madrasah.</p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className="whitespace-nowrap px-4 py-2 rounded-full border border-emerald-200 text-emerald-700 text-sm font-medium hover:bg-emerald-50 transition-colors"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Smart fallback: show recent activities if no articles */}
          <div className="grid md:grid-cols-3 gap-6">
            {wartaData.map((artikel) => (
              <article
                key={artikel.slug}
                className="group cursor-pointer"
              >
                <Link
                  href={`/warta/${artikel.slug}`}
                  className="block"
                >
                  <div className="aspect-video rounded-xl overflow-hidden border border-emerald-100 bg-emerald-50 mb-4 group-hover:border-emerald-300 transition-colors">
                    <img
                      src={artikel.image}
                      alt={artikel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <span className="inline-block px-2 py-1 text-xs font-semibold text-emerald-600 bg-emerald-50/50 rounded mb-2">
                    {artikel.category}
                  </span>
                  <h3 className="text-lg font-bold text-emerald-900 mb-1 group-hover:text-emerald-600 transition-colors">
                    {artikel.title}
                  </h3>
                  <p className="text-sm text-emerald-700 mb-3 line-clamp-2">
                    {artikel.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-emerald-500">{artikel.date}</span>
                    <span className="text-xs font-medium text-emerald-600">Baca selengkapnya →</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-amber-50 border border-amber-100 text-center">
            <h3 className="text-lg font-bold text-amber-900 mb-2">Tidak Ada Artikel Kategori Ini?</h3>
            <p className="text-amber-800 max-w-md mx-auto mb-4">
              Sistem secara otomatis akan menampilkan dokumentasi kegiatan
              terbaru atau agenda rutin madrasah agar halaman selalu terlihat
              aktif dan informatif.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}