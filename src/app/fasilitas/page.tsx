import Link from "next/link";

const fasilitasData = [
  { name: "Ruangan Kelas", icon: "🏫", desc: "Kelas ruang yang nyaman, beracuan kaca, dan dilengkapi AC serta papan tulis interaktif." },
  { name: "Perpustakaan", icon: "📚", desc: "Koleksi buku lengkap dari pelajaran, agama, hingga buku cerita untuk mengembangkan minat baca." },
  { name: "Mushola", icon: "🕌", desc: "Tempat ibadah yang nyaman untuk shalat berjamaah dan kegiatan keagamaan harian." },
  { name: "Area Bermain", icon: "🎠", desc: "Taman bermain yang aman dengan peralatan main edukatif untuk anak-anak." },
  { name: "Laboratorium Komputer", icon: "💻", desc: "Fasilitas komputer untuk literasi digital dan pembelajaran teknologi informasi." },
  { name: "Keamanan", icon: "🛡️", desc: "Amankan dengan petugas keamanan 24 jam dan CCTV di seluruh area madrasah." },
];

export default function FasilitasPage() {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-emerald-900 mb-4">Fasilitas & Lingkungan Belajar</h1>
            <p className="text-emerald-700 max-w-2xl mx-auto">
              Fasilitas modern yang mendukung proses belajar mengajar dan
              perkembangan holistik siswa.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fasilitasData.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl border border-emerald-100 bg-white hover:shadow-lg transition-shadow group">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-2xl mb-4 group-hover:bg-emerald-200 transition-colors">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-emerald-900 mb-2">{f.name}</h3>
                <p className="text-sm text-emerald-700 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-emerald-900 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Siap Membayar Anak Anda?</h2>
            <p className="text-emerald-200 mb-6 max-w-xl mx-auto">
              Kunjungi madrasah kami untuk survei lokasi dan lihat langsung
              fasilitas kami.
            </p>
            <Link href="/kontak" className="px-6 py-3 bg-amber-600 text-white rounded-xl font-medium hover:bg-amber-700 transition-colors">
              Jadwalkan Kunjungan Sekolah
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}