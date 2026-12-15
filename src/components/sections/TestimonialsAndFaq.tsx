"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MessageSquareQuote,
  HelpCircle,
} from "lucide-react";
import { faqData, testimonialsData } from "@/lib/cms";
import { cn } from "@/lib/utils";

export function TestimonialsAndFaq() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const prevSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setActiveSlide((prev) =>
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  const current = testimonialsData[activeSlide];

  return (
    <section className="py-16 lg:py-20 bg-[#FAFAF9] border-t border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Slider Testimoni Orang Tua (FR-08) */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              Testimoni Wali Murid
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
              Kata Orang Tua Tentang Kami
            </h2>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-emerald-900 text-white shadow-xl relative overflow-hidden">
            <div className="flex items-center gap-1 mb-4" aria-label={`Rating ${current.rating} dari 5`}>
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-4 h-4 fill-amber-400 text-amber-400"
                />
              ))}
            </div>

            <blockquote className="text-base sm:text-lg leading-relaxed text-emerald-50 min-h-[120px]">
              &ldquo;{current.kutipan}&rdquo;
            </blockquote>

            <div className="mt-6 pt-5 border-t border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-white text-sm sm:text-base">
                  {current.nama}
                </p>
                <p className="text-xs text-emerald-300">{current.peran}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Testimoni sebelumnya"
                  className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-emerald-800 text-white hover:bg-emerald-700 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Testimoni berikutnya"
                  className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4">
              {testimonialsData.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Pilih testimoni ${idx + 1}`}
                  className={cn(
                    "h-2.5 rounded-full transition-all",
                    idx === activeSlide
                      ? "w-7 bg-amber-400"
                      : "w-2.5 bg-emerald-700 hover:bg-emerald-500"
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Accordion FAQ (FR-08) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
                <HelpCircle className="w-3.5 h-3.5" />
                Pertanyaan Umum (FAQ)
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Informasi Penting Calon Wali Murid
              </h2>
            </div>
            <Link
              href="/ppdb"
              className="text-sm font-bold text-amber-700 hover:text-amber-800 underline underline-offset-4"
            >
              Ke Portal PPDB &rarr;
            </Link>
          </div>

          <div className="space-y-3">
            {faqData.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl bg-white border border-emerald-100 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-14 px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-emerald-50/50 transition-colors"
                  >
                    <span className="font-bold text-emerald-950 text-sm sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 text-emerald-700 shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-emerald-900/80 leading-relaxed border-t border-emerald-50">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
