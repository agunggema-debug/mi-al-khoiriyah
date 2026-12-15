import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  BookOpen,
  Landmark,
  Trees,
  Laptop,
  Utensils,
  Wifi,
  Trophy,
  Tv,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { facilitiesData, getWhatsAppUrl, siteConfig } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Fasilitas & Lingkungan Belajar",
  description: `Fasilitas belajar lengkap di ${siteConfig.namaSekolah}: Gedung Sekolah, Sarana Ibadah, Tempat Bermain, Kantin, Perpustakaan, Free Wifi Hotspot Area, Lapangan Olahraga, LCD Proyektor dan Komputer, serta Smart TV.`,
};

const iconMap = {
  building: Building2,
  book: BookOpen,
  landmark: Landmark,
  trees: Trees,
  utensils: Utensils,
  wifi: Wifi,
  trophy: Trophy,
  laptop: Laptop,
  tv: Tv,
};

export default function FasilitasPage() {
  return (
    <div className="flex flex-col flex-1 bg-[#FAFAF9]">
      <section className="py-12 lg:py-16 bg-white border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            Sarana &amp; Lingkungan Ramah Anak
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mb-4">
            Fasilitas &amp; Lingkungan Belajar
          </h1>
          <p className="text-emerald-900/80 max-w-2xl mx-auto text-sm sm:text-base">
            Kami memastikan ruang belajar yang bersih, sejuk, aman dari lalu
            lintas kendaraan, serta mendukung tumbuhnya kebiasaan ibadah dan
            literasi siswa.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {facilitiesData.map((f) => {
              const Icon = iconMap[f.iconName];
              return (
                <div
                  key={f.id}
                  className="p-5 sm:p-6 rounded-2xl border border-emerald-100 bg-white hover:shadow-lg hover:border-emerald-300 transition-all flex flex-col"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
                      {f.kapasitas}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-emerald-950 mb-2">
                    {f.name}
                  </h2>
                  <p className="text-sm text-emerald-900/80 leading-relaxed mb-4 flex-1">
                    {f.desc}
                  </p>
                  <ul className="space-y-1.5 pt-3 border-t border-emerald-50">
                    {f.fitur.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-semibold text-emerald-800"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-14 bg-emerald-900 rounded-3xl p-8 sm:p-10 text-white text-center shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
              Ingin Meninjau Langsung Lingkungan Madrasah?
            </h2>
            <p className="text-emerald-100/85 mb-7 max-w-xl mx-auto text-sm sm:text-base">
              Ayah dan Bunda dapat menjadwalkan kunjungan survei lokasi (School
              Tour) bersama tim panitia untuk melihat kelas, mushola, dan
              berdiskusi langsung dengan guru.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={getWhatsAppUrl(
                  `Assalamualaikum, saya ingin menjadwalkan School Tour (kunjungan lokasi) ke ${siteConfig.namaSekolah}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors w-full sm:w-auto"
              >
                <MapPin className="w-5 h-5" />
                <span>Jadwalkan School Tour (WhatsApp)</span>
              </a>
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center min-h-12 px-7 py-3 bg-emerald-800 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors w-full sm:w-auto"
              >
                Lihat Peta &amp; Alamat Lengkap
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
