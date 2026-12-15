"use client";

import Link from "next/link";
import { MessageCircle, CalendarCheck } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/lib/cms";

export function WhatsAppFloating() {
  const waUrl = getWhatsAppUrl();

  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-40 min-h-12 px-5 py-3 bg-emerald-700 text-white rounded-full shadow-xl shadow-emerald-950/20 hover:bg-emerald-800 transition-all hover:scale-105 items-center gap-2.5 border border-emerald-500/40"
        aria-label="Tanya Admin via WhatsApp"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="text-sm font-bold">Tanya Admin (WA)</span>
      </a>

      {/* Mobile Sticky Action Bar (FRD 2.2) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-emerald-200 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(6,78,59,0.1)]">
        <div className="grid grid-cols-2 gap-2 max-w-lg mx-auto">
          <Link
            href="/ppdb"
            className="flex items-center justify-center gap-1.5 min-h-11 px-2.5 sm:px-3 py-2.5 bg-amber-600 text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-amber-700 transition-colors text-center"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span className="truncate">Daftar PPDB {siteConfig.ppdb.tahunAjaran.split("/")[0]}</span>
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 min-h-11 px-2.5 sm:px-3 py-2.5 bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-emerald-800 transition-colors text-center"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="truncate">Tanya Admin WA</span>
          </a>
        </div>
      </div>
    </>
  );
}
