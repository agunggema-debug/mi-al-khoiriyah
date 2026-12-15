"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight, Clock, MapPin } from "lucide-react";
import {
  agendaRutinMadrasah,
  wartaCategories,
  wartaData,
} from "@/lib/cms";
import { cn } from "@/lib/utils";

export function WartaClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filtered =
    selectedCategory === "all"
      ? wartaData
      : wartaData.filter((item) => item.category === selectedCategory);

  const isUsingFallback = filtered.length === 0;
  const displayedArticles = isUsingFallback ? wartaData.slice(0, 3) : filtered;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-10">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            Publikasi &amp; Dokumentasi
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mb-2">
            Warta, Prestasi &amp; Agenda
          </h1>
          <p className="text-emerald-900/75 text-sm sm:text-base">
            Kabar terbaru seputar prestasi siswa, aktivitas harian madrasah,
            pengumuman PPDB, dan artikel parenting Islami.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter kategori warta"
        >
          {wartaCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "min-h-11 px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer",
                  active
                    ? "bg-emerald-700 text-white shadow-sm"
                    : "bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-50"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Smart Fallback Banner ONLY when a category has no items (FR-06) */}
      {isUsingFallback && (
        <div className="mb-8 p-5 rounded-2xl bg-amber-50 border border-amber-200">
          <p className="text-sm font-bold text-amber-950 mb-1">
            Dokumentasi Kegiatan &amp; Warta Pilihan Madrasah
          </p>
          <p className="text-xs sm:text-sm text-amber-900/85">
            Berikut kami tampilkan dokumentasi kegiatan terbaru dan agenda
            rutin madrasah yang sedang berjalan.
          </p>
        </div>
      )}

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedArticles.map((artikel) => (
          <article
            key={artikel.slug}
            className="group rounded-2xl overflow-hidden border border-emerald-100 bg-white hover:border-emerald-300 hover:shadow-md transition-all flex flex-col"
          >
            <Link
              href={`/warta/${artikel.slug}`}
              className="flex flex-col flex-1"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-emerald-50">
                <Image
                  src={artikel.image}
                  alt={artikel.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 text-xs font-bold text-emerald-800 bg-emerald-100 rounded-md">
                    {artikel.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-700/80">
                    <Calendar className="w-3.5 h-3.5" />
                    {artikel.date}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-emerald-950 mb-2 group-hover:text-emerald-700 transition-colors line-clamp-2">
                  {artikel.title}
                </h2>
                <p className="text-sm text-emerald-900/75 mb-4 line-clamp-2 flex-1">
                  {artikel.excerpt}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-emerald-50 text-xs">
                  <span className="text-emerald-700 font-medium">
                    {artikel.readTime}
                  </span>
                  <span className="font-bold text-amber-700 inline-flex items-center gap-1">
                    Baca selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {/* Agenda Rutin Madrasah (FR-06 Smart Fallback / Active Schedule) */}
      <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-emerald-100 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-950 mb-2">
          Agenda Rutin &amp; Pembiasaan Madrasah
        </h2>
        <p className="text-sm text-emerald-900/75 mb-6">
          Aktivitas mingguan yang selalu hidup dan berjalan konsisten di
          lingkungan madrasah.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {agendaRutinMadrasah.map((agenda) => (
            <div
              key={agenda.hari}
              className="p-4 rounded-2xl bg-[#FAFAF9] border border-emerald-100 space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700">
                <Clock className="w-3.5 h-3.5" />
                <span>{agenda.hari}</span>
              </div>
              <h3 className="font-bold text-emerald-950 text-sm">
                {agenda.kegiatan}
              </h3>
              <p className="inline-flex items-center gap-1 text-xs text-emerald-700">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{agenda.lokasi}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
