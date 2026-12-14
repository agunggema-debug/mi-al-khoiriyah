"use client";

import { motion } from "framer-motion";
import { Users, GraduationCap, Award, BookOpen } from "lucide-react";

const stats = [
  { label: "Siswa Aktif", value: "500+", icon: Users, color: "text-emerald-600" },
  { label: "Pendidik & Staf", value: "45+", icon: GraduationCap, color: "text-amber-600" },
  { label: "Tahun Berdiri", value: "15+", icon: BookOpen, color: "text-emerald-700" },
  { label: "Prestasi", value: "120+", icon: Award, color: "text-amber-700" },
];

export function Stats() {
  return (
    <section className="py-20 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 text-center"
            >
              <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center mx-auto mb-4 shadow-sm border border-emerald-100">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-emerald-900 mb-1">{stat.value}</div>
              <div className="text-sm text-emerald-700 font-medium uppercase tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}