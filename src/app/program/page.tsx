import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Sparkles, BookOpen, GraduationCap, Trophy } from "lucide-react";
import { ekstrakurikulerData, programData, siteConfig } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Program & Kurikulum",
  description: `Program unggulan ${siteConfig.namaSekolah}: Tahfidz & Keagamaan, Akademik Dwi-Bahasa, Pembiasaan Adab, serta Ekstrakurikuler (Tahfidz, Tari Jaipongan, Renang, Hadroh, Matematika, Karate, Volleyball).`,
};

export default function ProgramPage() {
  return (
    <div className="flex flex-col flex-1 bg-[#FAFAF9]">
      <section className="py-12 lg:py-16 bg-white border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            {siteConfig.kurikulum}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mb-4">
            Program Unggulan &amp; Ekstrakurikuler
          </h1>
          <p className="text-emerald-900/80 max-w-2xl mx-auto text-sm sm:text-base">
            Setiap program dirancang dengan metode pembelajaran aktif dan target
            capaian bertahap dari Kelas 1 hingga Kelas 6 agar perkembangan anak
            terukur dengan baik.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Tabs defaultValue={programData[0].id} className="w-full">
            <TabsList className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5 mb-8 bg-white p-2 rounded-2xl border border-emerald-100 shadow-xs h-auto">
              {programData.map((p) => (
                <TabsTrigger
                  key={p.id}
                  value={p.id}
                  className="min-h-12 h-auto px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-emerald-800 whitespace-normal text-center leading-snug transition-all hover:bg-emerald-50 data-[state=active]:bg-emerald-700 data-[state=active]:text-white data-[state=active]:shadow-sm cursor-pointer"
                >
                  {p.shortTitle}
                </TabsTrigger>
              ))}
            </TabsList>

            {programData.map((p) => (
              <TabsContent
                key={p.id}
                value={p.id}
                className="space-y-8 focus-visible:outline-none"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-3xl border border-emerald-100 shadow-xs">
                  <div className="lg:col-span-7 space-y-5">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                      {p.title}
                    </h2>
                    <p className="text-emerald-900/80 leading-relaxed text-sm sm:text-base">
                      {p.desc}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                        <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-1.5">
                          <GraduationCap className="w-4 h-4" />
                          <span>Target Capaian Lulusan</span>
                        </div>
                        <p className="text-xs sm:text-sm text-emerald-900/85">
                          {p.capaian}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100">
                        <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-1.5">
                          <Sparkles className="w-4 h-4" />
                          <span>Metode Pembelajaran</span>
                        </div>
                        <p className="text-xs sm:text-sm text-amber-950/85">
                          {p.metode}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {p.highlights.map((hl) => (
                        <span
                          key={hl}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100/70 text-emerald-900 text-xs font-bold"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                          {hl}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-emerald-200 shadow-md">
                      <Image
                        src={p.image}
                        alt={`Dokumentasi ${p.title}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Target Capaian per Jenjang Kelas 1-6 (FR-05) */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-emerald-100 shadow-xs">
                  <h3 className="text-lg sm:text-xl font-bold text-emerald-950 mb-5">
                    Target Capaian Per Jenjang (Kelas 1–6) — {p.shortTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {p.capaianPerKelas.map((item) => (
                      <div
                        key={item.kelas}
                        className="p-4 rounded-2xl bg-[#FAFAF9] border border-emerald-100"
                      >
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-bold mb-2">
                          {item.kelas}
                        </span>
                        <p className="text-sm text-emerald-900/85 leading-relaxed">
                          {item.target}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>

          {/* Daftar Ekstrakurikuler Pilihan */}
          <div className="mt-12 bg-white p-6 sm:p-8 rounded-3xl border border-emerald-100 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
                  <Trophy className="w-3.5 h-3.5" />
                  Bakat &amp; Minat Siswa
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-950">
                  Ekstrakurikuler {siteConfig.namaSekolah}
                </h2>
                <p className="text-sm text-emerald-900/75 mt-1">
                  Pilihan kegiatan pengembangan bakat, seni, olahraga, dan
                  prestasi akademik untuk seluruh siswa.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {ekstrakurikulerData.map((ekskul) => (
                <div
                  key={ekskul.id}
                  className="p-5 rounded-2xl bg-[#FAFAF9] border border-emerald-100 hover:border-emerald-300 hover:shadow-sm transition-all flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h3 className="font-bold text-emerald-950 text-base">
                      {ekskul.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold shrink-0">
                      {ekskul.kategori}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-900/80 leading-relaxed mb-3 flex-1">
                    {ekskul.desc}
                  </p>
                  <div className="pt-2.5 border-t border-emerald-100 text-xs text-emerald-700 font-semibold">
                    Target: {ekskul.target}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-emerald-900 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-2">
                Ingin Konsultasi Program Belajar Ananda?
              </h2>
              <p className="text-emerald-200 text-sm sm:text-base">
                Lihat jadwal pendaftaran PPDB T.A. {siteConfig.ppdb.tahunAjaran}{" "}
                atau ajukan pertanyaan langsung kepada tim kurikulum kami.
              </p>
            </div>
            <Link
              href="/ppdb"
              className="inline-flex items-center justify-center min-h-12 px-7 py-3 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors shrink-0 w-full md:w-auto"
            >
              Daftar PPDB Sekarang
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
