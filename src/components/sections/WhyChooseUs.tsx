"use client";

import Link from "next/link";
import { ShieldCheck, Users, BookOpen, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Lingkungan Aman & Nyaman",
    desc: "Keamanan terjamin dengan pengawasan penuh dan fasilitas yang ramah anak.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: Users,
    title: "Rasio Kelas Ideal",
    desc: "Jumlah siswa per kelas yang ideal untuk perhatian maksimal dari guru.",
    color: "bg-amber-50 text-amber-700",
  },
  {
    icon: BookOpen,
    title: "Pembiasaan Ibadah Harian",
    desc: "Dhuha, dzuhur berjamaah, bacaan Al-Qur'an, dan akhlaq every day.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: HeartHandshake,
    title: "Komunikasi Intensif Guru-Wali",
    desc: "Koordinasi terpadu antara guru dan orang tua untuk perkembangan anak.",
    color: "bg-amber-50 text-amber-700",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-emerald-900 mb-4">Mengapa Memilih MI Al-Khoriyah BANI YUSUF?</h2>
          <p className="text-emerald-700 max-w-2xl mx-auto">
            Kami berkomitmen menyediakan pendidikan dasar yang berkualitas
            dengan landasan keagamaan yang kuat.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div key={i} className={`p-6 rounded-2xl border border-border text-center hover:border-emerald-200 transition-colors ${feature.color}`}>
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center mx-auto mb-4 text-emerald-600">
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-emerald-700 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}