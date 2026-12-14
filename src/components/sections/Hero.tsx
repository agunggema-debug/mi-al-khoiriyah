"use client";

import Link from "next/link";
import { Mail, Calendar, Check, Play, Award } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-50/50 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-amber-100/50 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold uppercase tracking-wider inline-block">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              PPDB Tahun Ajaran 2027/2028 Dibuka
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl lg:text-6xl font-bold text-emerald-900 leading-tight tracking-tight"
            >
              <span className="block">Membentuk Generasi</span>
              <span className="block text-emerald-600">Qur'ani, Berakhlak Mulia, dan Unggul</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg lg:text-xl text-emerald-700/90 leading-relaxed max-w-lg"
            >
              Madrasah Ibtidaiyah terakreditasi dengan kurikulum Kemenag &
              Merdeka, pembiasaan adab dan ibadah harian, serta lingkungan
              belajar yang aman dan nyaman untuk anak Anda.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/ppdb" className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-amber-600 text-white text-lg font-bold rounded-xl shadow-xl shadow-amber-200 hover:bg-amber-700 transition-all hover:scale-[1.02]">
                <Calendar className="w-5 h-5" />
                Daftar PPDB Sekarang
              </Link>
              <Link
                href="https://wa.me/6281234567890?text=Assalamualaikum,%20saya%20bertanya%20tentang%20PPDB%20MI%20Al-Khoriyah%20BANI%20YUSUF"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-white text-emerald-900 text-lg font-bold rounded-xl shadow-lg border border-emerald-200 hover:bg-emerald-50 transition-all hover:scale-[1.02]"
              >
                <Mail className="w-5 h-5" />
                Tanya Admin
              </Link>
            </motion.div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-emerald-200"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/30 to-transparent"></div>
              <img
                src="/placeholder-hero.jpg"
                alt="Kegiatan siswa MI Al-Khoriyah BANI YUSUF"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-emerald-900/90 to-transparent">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <Award className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">Terakreditasi Baik</h3>
                    <p className="text-emerald-200 text-sm">Standar Pendidikan Nasional</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 opacity-60"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Check className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-emerald-800">Kurikulum Kemenag & Merdeka</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Play className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-emerald-800">Pembiasaan Adab & Ibadah</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Check className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-emerald-800">Guru Terkualifikasi S1/S2</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}