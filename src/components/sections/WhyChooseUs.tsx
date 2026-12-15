"use client";

import { ShieldCheck, Users, BookOpen, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/cms";

const features = [
  {
    icon: ShieldCheck,
    title: "Lingkungan Aman & Nyaman",
    desc: "Area madrasah jauh dari jalan raya, dilengkapi CCTV, petugas keamanan, dan sistem kartu antar-jemput siswa.",
    cardClass: "bg-emerald-50/70 border-emerald-200",
    iconClass: "bg-emerald-700 text-white",
  },
  {
    icon: Users,
    title: "Rasio Kelas Ideal",
    desc: "Maksimal 28 siswa per kelas agar setiap anak mendapatkan perhatian akademik dan pembinaan karakter yang optimal.",
    cardClass: "bg-amber-50/70 border-amber-200",
    iconClass: "bg-amber-600 text-white",
  },
  {
    icon: BookOpen,
    title: "Pembiasaan Ibadah Harian",
    desc: "Shalat Dhuha & Dzuhur berjamaah, setoran tahfidz pagi, doa harian, dan pembinaan akhlakul karimah setiap hari.",
    cardClass: "bg-emerald-50/70 border-emerald-200",
    iconClass: "bg-emerald-700 text-white",
  },
  {
    icon: HeartHandshake,
    title: "Komunikasi Intensif Guru-Wali",
    desc: "Laporan perkembangan adab dan belajar berkala bersama wali kelas melalui buku penghubung dan WhatsApp resmi.",
    cardClass: "bg-amber-50/70 border-amber-200",
    iconClass: "bg-amber-600 text-white",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-20 bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            Keunggulan Madrasah
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-3">
            Mengapa Memilih {siteConfig.namaSekolah}?
          </h2>
          <p className="text-emerald-900/75 max-w-2xl mx-auto text-sm sm:text-base">
            Kami menghadirkan ekosistem pendidikan dasar yang menyeimbangkan
            kecerdasan intelektual, spiritual, dan kematangan akhlak anak.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className={`p-6 rounded-2xl border shadow-xs hover:shadow-md transition-all ${feature.cardClass}`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 shadow-xs ${feature.iconClass}`}
              >
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-emerald-950 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-emerald-900/80 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
