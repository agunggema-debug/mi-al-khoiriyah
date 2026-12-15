import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  School,
  Users,
  Building2,
  ShieldCheck,
  Award,
  GraduationCap,
  CheckCircle2,
  Network,
} from "lucide-react";
import {
  principalGreeting,
  siteConfig,
  teachersData,
} from "@/lib/cms";

export const metadata: Metadata = {
  title: "Profil Madrasah",
  description: `Profil resmi ${siteConfig.namaSekolah}: sejarah, visi & misi, akreditasi, struktur organisasi, dan daftar pendidik berkualifikasi S1/S2.`,
};

const misiList = [
  "Menanamkan kecintaan terhadap Al-Qur'an melalui pembinaan tahsin dan tahfidz bertahap sejak kelas 1.",
  "Menyelenggarakan pembelajaran aktif yang memadukan Kurikulum Kemenag dan Kurikulum Merdeka.",
  "Membiasakan adab Islami, shalat berjamaah, serta kepedulian sosial dalam keseharian siswa.",
  "Membangun kemitraan komunikasi yang erat antara madrasah dan orang tua wali murid.",
];

const strukturOrganisasi = [
  { jabatan: "Ketua Yayasan", nama: siteConfig.yayasan },
  { jabatan: "Kepala Madrasah", nama: principalGreeting.nama },
  { jabatan: "Wakil Kepala Kurikulum", nama: "Bapak Rudi Hartono, S.Pd., Gr." },
  { jabatan: "Koordinator Tahfidz & Adab", nama: "Ustadz Ahmad Fuadi, S.Pd.I., Al-Hafidz" },
  { jabatan: "Koordinator Kesiswaan & Ekskul", nama: "Ustadzah Fatimah Az-Zahra, S.Pd." },
  { jabatan: "Koordinator Kelas Awal (1–3)", nama: "Ustadzah Siti Rahayu, S.Pd." },
];

export default function ProfilPage() {
  return (
    <div className="flex flex-col flex-1 bg-[#FAFAF9]">
      {/* Header Banner */}
      <section className="py-12 lg:py-16 bg-white border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4">
              <School className="w-4 h-4" />
              Profil Resmi Madrasah
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mb-4">
              Mengenal {siteConfig.namaSekolah}
            </h1>
            <p className="text-base sm:text-lg text-emerald-900/80 leading-relaxed">
              Berdiri di bawah naungan {siteConfig.yayasan} sejak tahun{" "}
              {siteConfig.tahunBerdiri}, kami berkomitmen mendidik generasi
              Islami yang kuat akidahnya, santun akhlaknya, dan siap berprestasi.
            </p>
          </div>
        </div>
      </section>

      {/* Identitas, Sejarah, Visi Misi */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-xs">
              <div className="flex items-center gap-3 mb-5">
                <Image
                  src="/logo.png"
                  alt={`Logo ${siteConfig.namaSekolah}`}
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <h2 className="font-bold text-emerald-950 text-lg">
                    Identitas &amp; Legalitas
                  </h2>
                  <p className="text-xs text-emerald-700">
                    {siteConfig.akreditasiDetail}
                  </p>
                </div>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-2 border-b border-emerald-50">
                  <dt className="text-emerald-700 font-medium shrink-0">Nama Resmi</dt>
                  <dd className="font-bold text-emerald-950 sm:text-right">
                    {siteConfig.namaSekolah}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-2 border-b border-emerald-50">
                  <dt className="text-emerald-700 font-medium shrink-0">NPSN / NSM</dt>
                  <dd className="font-mono font-bold text-emerald-950">
                    {siteConfig.npsn} / {siteConfig.nsm}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-2 border-b border-emerald-50">
                  <dt className="text-emerald-700 font-medium shrink-0">Akreditasi</dt>
                  <dd className="font-bold text-amber-700">
                    {siteConfig.akreditasi}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-2 border-b border-emerald-50">
                  <dt className="text-emerald-700 font-medium shrink-0">Kurikulum</dt>
                  <dd className="font-semibold text-emerald-950 sm:text-right">
                    {siteConfig.kurikulum}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 pt-2">
                  <dt className="text-emerald-700 font-medium shrink-0">Tahun Berdiri</dt>
                  <dd className="font-bold text-emerald-950">
                    {siteConfig.tahunBerdiri}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-900 text-white shadow-md">
              <div className="flex items-center gap-2.5 mb-4">
                <Network className="w-5 h-5 text-amber-400" />
                <h2 className="font-bold text-lg">Struktur Organisasi</h2>
              </div>
              <ul className="space-y-3 text-sm">
                {strukturOrganisasi.map((item) => (
                  <li
                    key={item.jabatan}
                    className="pb-2.5 border-b border-emerald-800 last:border-b-0 last:pb-0"
                  >
                    <p className="text-xs text-amber-300 font-semibold">
                      {item.jabatan}
                    </p>
                    <p className="font-medium text-white">{item.nama}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-emerald-100 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-800">
                <Building2 className="w-5 h-5" />
                <h2 className="text-xl font-bold text-emerald-950">
                  Sejarah Singkat Madrasah
                </h2>
              </div>
              <p className="text-sm sm:text-base text-emerald-900/80 leading-relaxed">
                {siteConfig.namaSekolah} dirintis pada tahun{" "}
                {siteConfig.tahunBerdiri} di Batujajar sebagai wujud ikhtiar
                masyarakat dan {siteConfig.yayasan} untuk menghadirkan sekolah
                dasar berciri khas Islam yang terjangkau, aman, dan unggul
                mutunya.
              </p>
              <p className="text-sm sm:text-base text-emerald-900/80 leading-relaxed">
                Hingga kini, madrasah telah meluluskan ratusan alumni yang
                melanjutkan pendidikan ke berbagai SMP dan MTs favorit serta
                pesantren modern dengan bekal hafalan Al-Qur&apos;an dan
                akhlakul karimah.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-emerald-100 shadow-xs space-y-5">
              <div className="flex items-center gap-2.5 text-emerald-800">
                <ShieldCheck className="w-5 h-5" />
                <h2 className="text-xl font-bold text-emerald-950">
                  Visi &amp; Misi Madrasah
                </h2>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
                  Visi Madrasah
                </p>
                <p className="font-bold text-emerald-950 text-base">
                  &ldquo;Terwujudnya Generasi Qur&apos;ani, Berakhlak Mulia,
                  Cerdas, Mandiri, dan Unggul dalam Prestasi.&rdquo;
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-3">
                  Misi Madrasah
                </p>
                <ul className="space-y-2.5">
                  {misiList.map((misi) => (
                    <li
                      key={misi}
                      className="flex items-start gap-2.5 text-sm text-emerald-900/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{misi}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-emerald-950">
                    {siteConfig.akreditasi}
                  </p>
                  <p className="text-xs text-emerald-800">
                    Standar Pendidikan Nasional
                  </p>
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-emerald-950">
                    96% S1 &amp; S2
                  </p>
                  <p className="text-xs text-amber-900">
                    Kualifikasi Tenaga Pendidik
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kenali Guru Kami (FR-04) */}
      <section className="py-12 lg:py-16 bg-white border-t border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
                <Users className="w-3.5 h-3.5" />
                Tenaga Pendidik Kompeten
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Kenali Guru &amp; Staf Kami
              </h2>
            </div>
            <Link
              href="/ppdb"
              className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-sm hover:bg-amber-700 transition-colors w-full sm:w-auto"
            >
              Daftar PPDB {siteConfig.ppdb.tahunAjaran}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teachersData.map((guru) => (
              <div
                key={guru.id}
                className="p-6 rounded-2xl border border-emerald-100 bg-[#FAFAF9] hover:border-emerald-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-lg shrink-0 ${guru.colorClass}`}
                  >
                    {guru.initials}
                  </div>
                  <div>
                    <h3 className="font-bold text-emerald-950 text-base">
                      {guru.name}
                    </h3>
                    <p className="text-xs font-bold text-amber-700">
                      {guru.jabatan}
                    </p>
                  </div>
                </div>
                <div className="space-y-2 pt-3 border-t border-emerald-100 text-sm text-emerald-900/85">
                  <p>
                    <span className="font-semibold text-emerald-950">
                      Mata Pelajaran:
                    </span>{" "}
                    {guru.mapel}
                  </p>
                  <p>
                    <span className="font-semibold text-emerald-950">
                      Pendidikan:
                    </span>{" "}
                    {guru.pendidikan}
                  </p>
                  <p className="text-xs font-semibold text-emerald-700">
                    Pengalaman: {guru.pengalaman}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
