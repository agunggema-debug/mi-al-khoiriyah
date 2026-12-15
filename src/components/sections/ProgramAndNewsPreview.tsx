import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Trophy } from "lucide-react";
import { ekstrakurikulerData, programData, wartaData } from "@/lib/cms";

export function ProgramAndNewsPreview() {
  const latestArticles = wartaData.slice(0, 3);

  return (
    <>
      {/* Program Unggulan Preview */}
      <section className="py-16 lg:py-20 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
                Kurikulum &amp; Pembiasaan
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Program Unggulan Madrasah
              </h2>
            </div>
            <Link
              href="/program"
              className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-bold text-sm hover:bg-emerald-800 transition-colors self-start sm:self-auto"
            >
              <span>Jelajahi Detail Program Kelas 1–6</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programData.map((prog) => (
              <div
                key={prog.id}
                className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className={`w-3 h-3 rounded-full shrink-0 ${prog.accentColor}`}
                    />
                    <h3 className="text-lg font-bold text-emerald-950">
                      {prog.title}
                    </h3>
                  </div>
                  <p className="text-sm text-emerald-900/80 leading-relaxed mb-4">
                    {prog.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-emerald-50">
                  {prog.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      {hl}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white border border-emerald-100 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-600 shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-emerald-950">
                  Pilihan Ekstrakurikuler Madrasah
                </h3>
              </div>
              <Link
                href="/program"
                className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1"
              >
                <span>Detail Ekstrakurikuler</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {ekstrakurikulerData.map((item) => (
                <div
                  key={item.id}
                  className="px-3 py-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100 text-center"
                >
                  <p className="text-xs sm:text-sm font-bold text-emerald-950">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-emerald-700 mt-0.5">
                    {item.kategori}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Warta & Prestasi Terbaru */}
      <section className="py-16 lg:py-20 bg-white border-t border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
                Kabar Terkini Madrasah
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Warta, Prestasi &amp; Agenda
              </h2>
            </div>
            <Link
              href="/warta"
              className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-sm hover:bg-emerald-100 transition-colors self-start sm:self-auto"
            >
              <span>Lihat Semua Warta</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestArticles.map((artikel) => (
              <article
                key={artikel.slug}
                className="group rounded-2xl overflow-hidden border border-emerald-100 bg-[#FAFAF9] hover:border-emerald-300 hover:shadow-md transition-all flex flex-col"
              >
                <Link href={`/warta/${artikel.slug}`} className="flex flex-col flex-1">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-100">
                    <Image
                      src={artikel.image}
                      alt={artikel.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 text-xs font-bold">
                        {artikel.categoryLabel}
                      </span>
                      <span className="text-xs text-emerald-700/80">
                        {artikel.date}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-emerald-950 group-hover:text-emerald-700 transition-colors mb-2 line-clamp-2">
                      {artikel.title}
                    </h3>
                    <p className="text-sm text-emerald-900/75 line-clamp-2 mb-4 flex-1">
                      {artikel.excerpt}
                    </p>
                    <span className="text-xs font-bold text-amber-700 inline-flex items-center gap-1">
                      Baca selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
