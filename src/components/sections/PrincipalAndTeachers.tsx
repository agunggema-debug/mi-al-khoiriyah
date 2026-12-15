import Link from "next/link";
import Image from "next/image";
import { Quote, GraduationCap, ArrowRight } from "lucide-react";
import { principalGreeting, teachersData } from "@/lib/cms";

export function PrincipalAndTeachers() {
  const featuredTeachers = teachersData.slice(0, 4);

  return (
    <section className="py-16 lg:py-20 bg-white border-y border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Sambutan Kepala Madrasah (FR-04) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-emerald-200 shadow-xl bg-emerald-50 max-w-md mx-auto lg:max-w-none">
              <Image
                src={principalGreeting.foto}
                alt={`Foto ${principalGreeting.nama} - ${principalGreeting.jabatan}`}
                width={800}
                height={900}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="w-full h-[320px] sm:h-[380px] lg:h-[420px] object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
              Sambutan Kepala Madrasah
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
              {principalGreeting.nama}
            </h2>
            <p className="text-sm font-semibold text-emerald-700 -mt-2">
              {principalGreeting.jabatan}
            </p>

            <blockquote className="p-5 rounded-2xl bg-emerald-50 border-l-4 border-emerald-700 text-emerald-950 italic text-base leading-relaxed flex gap-3">
              <Quote className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <span>&ldquo;{principalGreeting.kutipan}&rdquo;</span>
            </blockquote>

            <div className="space-y-3 text-sm sm:text-base text-emerald-900/80 leading-relaxed">
              {principalGreeting.sambutan.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Cuplikan Kenali Guru Kami (FR-04) */}
        <div className="pt-6 border-t border-emerald-100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
                Pendidik Kompeten &amp; Ramah Anak
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Kenali Guru Kami
              </h2>
            </div>
            <Link
              href="/profil"
              className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 font-bold text-sm border border-emerald-200 hover:bg-emerald-100 transition-colors self-start sm:self-auto"
            >
              <span>Lihat Semua Guru &amp; Profil</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredTeachers.map((teacher) => (
              <div
                key={teacher.id}
                className="p-5 rounded-2xl bg-[#FAFAF9] border border-emerald-100 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-base shrink-0 shadow-xs ${teacher.colorClass}`}
                  >
                    {teacher.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-emerald-950 text-sm leading-snug">
                      {teacher.name}
                    </h3>
                    <p className="text-xs font-semibold text-amber-700 mt-0.5">
                      {teacher.jabatan}
                    </p>
                  </div>
                </div>
                <div className="mt-auto space-y-1.5 pt-3 border-t border-emerald-100 text-xs text-emerald-900/80">
                  <p>
                    <span className="font-semibold text-emerald-950">Bidang:</span>{" "}
                    {teacher.mapel}
                  </p>
                  <p className="flex items-start gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{teacher.pendidikan}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
