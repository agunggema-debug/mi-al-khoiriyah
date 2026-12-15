"use client";

import Link from "next/link";
import Image from "next/image";
import {
  CalendarCheck,
  MessageCircle,
  CheckCircle2,
  Award,
  BookOpenCheck,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { getWhatsAppUrl, siteConfig } from "@/lib/cms";

export function Hero() {
  return (
    <section className="relative pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-16 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#FAFAF9] via-emerald-50/40 to-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-200/40 blur-[100px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-200/40 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            {/* Dynamic Official Badges (FR-02) */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                PPDB T.A. {siteConfig.ppdb.tahunAjaran} {siteConfig.ppdb.statusGlobal}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold">
                <Award className="w-3.5 h-3.5 text-amber-700" />
                {siteConfig.akreditasi}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-xs">
                <BookOpenCheck className="w-3.5 h-3.5 text-emerald-700" />
                {siteConfig.kurikulum}
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-extrabold text-emerald-950 leading-[1.15] tracking-tight"
            >
              Membentuk Generasi{" "}
              <span className="text-emerald-700">Qur&apos;ani</span>, Berakhlak
              Mulia, dan{" "}
              <span className="text-amber-600">Unggul dalam Prestasi</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base sm:text-lg text-emerald-900/80 leading-relaxed max-w-2xl"
            >
              {siteConfig.namaSekolah} memadukan pendidikan agama Islam yang
              hangat, pembiasaan adab &amp; tahfidz harian, serta kurikulum
              nasional modern dalam lingkungan belajar yang aman dan ramah anak.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3.5 pt-2"
            >
              <Link
                href="/ppdb"
                className="inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3.5 bg-amber-600 text-white text-base font-bold rounded-xl shadow-lg shadow-amber-600/25 hover:bg-amber-700 transition-all hover:scale-[1.01]"
              >
                <CalendarCheck className="w-5 h-5 shrink-0" />
                <span>Daftar Sekarang</span>
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3.5 bg-white text-emerald-900 text-base font-bold rounded-xl shadow-sm border-2 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300 transition-all"
              >
                <MessageCircle className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>Konsultasi via WhatsApp</span>
              </a>
            </motion.div>

            {/* Trust Highlights */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: CheckCircle2, text: "Tahfidz Juz 30 & Adab Harian" },
                { icon: ShieldCheck, text: "Lingkungan Aman & CCTV 24 Jam" },
                { icon: Award, text: "96% Guru Berkualifikasi S1/S2" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-900/85"
                >
                  <item.icon className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-200 bg-emerald-900"
            >
              <Image
                src="/images/hero-madrasah.png"
                alt={`Suasana belajar dan identitas ${siteConfig.namaSekolah}`}
                width={1200}
                height={840}
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="w-full h-[240px] sm:h-[360px] lg:h-[420px] object-cover"
              />
              <div className="p-4 sm:p-5 bg-emerald-950/95 text-white flex items-center gap-3 sm:gap-4 border-t border-emerald-800">
                <Image
                  src="/logo.png"
                  alt={`Lambang ${siteConfig.namaSekolah}`}
                  width={48}
                  height={48}
                  className="w-11 h-11 sm:w-12 sm:h-12 object-contain bg-white rounded-xl p-1 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-bold text-sm sm:text-base">
                    {siteConfig.akreditasiDetail}
                  </p>
                  <p className="text-xs text-emerald-200 leading-relaxed">
                    NPSN {siteConfig.npsn} &bull; {siteConfig.kontak.alamatSingkat}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
