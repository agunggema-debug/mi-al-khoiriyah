import Link from "next/link";
import { Share2, Mail, Calendar, User } from "lucide-react";

const artikelDetail = {
  slug: "prestasi-olimpiade-matematika-2027",
  title: "Siswa MI Al-Khoriyah Raih Juara 1 Olimpiade Matematika Tingkat Kabupaten",
  category: "Prestasi Siswa",
  date: "14 Desember 2026",
  author: "Admin MI Al-Khoriyah",
  content: `
    <p>Siswa kelas 6 MI Al-Khoriyah BANI YUSUF berhasil meraih prestasi luar biasa dengan meraih juara 1 dalam kompetisi Olimpiade Matematika Tingkat Kabupaten yang digelar pada Sabtu, 12 Desember 2026.</p>
    <p>Kompetisi yang diikuti oleh 25 madrasah dari seluruh kabupaten ini mencakup materi matematika dari kelas 1 hingga 6. Representasi kami, Ahmad Fauzi dari kelas 6B, berhasil mengalahkan peserta lain dengan skor tertinggi.</p>
    <p>"Kami sangat bangga dengan prestasi Ahmad. Ini adalah bukti bahwa program pembelajaran kami yang menggabungkan kurikulum Kemenag dan Kurikulum Merdeka berhasil menghasilkan siswa yang unggul," kata Kepala Madrasah, Ustadzah Aisyah, S.Pd.</p>
    <p>Prestasi ini menambah koleksi trofi madrasah yang semakin menebar. Kami berterima kasih kepada guru pengamping dan orang tua yang telah mendukung.</p>
  `,
};

export default function WartaDetailPage({ params }: { params: { slug: string } }) {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-8 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <nav className="mb-8">
            <Link href="/warta" className="text-emerald-600 hover:text-emerald-500 flex items-center gap-1 text-sm font-medium">
              <span>←</span> Kembali ke Warta
            </Link>
          </nav>

          <article>
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded uppercase">
                {artikelDetail.category}
              </span>
              <span className="text-xs text-emerald-500">
                <Calendar className="w-3 h-3 mr-1" />
                {artikelDetail.date}
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-bold text-emerald-900 mb-6 leading-tight">
              {artikelDetail.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-emerald-600 mb-8 border-b border-emerald-100 pb-4">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{artikelDetail.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 cursor-pointer hover:text-emerald-600 transition-colors" />
                <span className="cursor-pointer hover:text-emerald-600 transition-colors">Bagikan</span>
              </div>
            </div>

            <div className="prose prose-lg text-emerald-700 max-w-none" dangerouslySetInnerHTML={{ __html: artikelDetail.content }} />

            <div className="mt-12 p-6 rounded-2xl border border-emerald-200 bg-emerald-50">
              <h3 className="font-bold text-emerald-900 mb-3">Bagikan Artikel Ini</h3>
              <div className="flex gap-3">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(artikelDetail.title + " - " + "https://mialkhoriyah.sch.id/warta/" + artikelDetail.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                >
                  <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-green-500">
                    <span className="text-[10px]">✓</span>
                  </span>
                  WhatsApp
                </a>
                <a
                  href={"https://www.facebook.com/sharer/sharer.php?u=https://mialkhoriyah.sch.id/warta/" + artikelDetail.slug}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}