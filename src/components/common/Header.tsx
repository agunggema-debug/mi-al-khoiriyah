"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { getWhatsAppUrl, siteConfig } from "@/lib/cms";

const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/program", label: "Program" },
  { href: "/fasilitas", label: "Fasilitas" },
  { href: "/warta", label: "Warta & Prestasi" },
  { href: "/kontak", label: "Kontak" },
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 w-full z-50 transition-all duration-300 border-b",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-emerald-100"
            : "bg-[#FAFAF9]/95 backdrop-blur-sm border-emerald-100/60"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6 py-2.5 sm:py-3">
          {/* Official Logo + Tagline */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg"
          >
            <Image
              src="/logo.png"
              alt={`Logo Resmi ${siteConfig.namaSekolah}`}
              width={44}
              height={44}
              loading="eager"
              className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 object-contain"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-base lg:text-lg font-bold text-emerald-950 tracking-tight truncate">
                {siteConfig.namaPendek}{" "}
                <span className="text-emerald-700">{siteConfig.subNama}</span>
              </span>
              <span className="hidden xs:block sm:block text-[10px] sm:text-xs font-medium text-emerald-700/80 truncate">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-sm font-semibold transition-colors whitespace-nowrap py-2",
                    active
                      ? "text-emerald-700 border-b-2 border-amber-600"
                      : "text-emerald-950/80 hover:text-emerald-700"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Link
              href="/ppdb"
              className="hidden sm:inline-flex items-center gap-1.5 sm:gap-2 min-h-11 px-3 sm:px-4 py-2.5 bg-amber-600 text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-amber-700 transition-colors shadow-md shadow-amber-600/20 whitespace-nowrap"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              <span>Info PPDB {siteConfig.ppdb.tahunAjaran}</span>
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center justify-center h-11 w-11 bg-emerald-700 rounded-xl text-white hover:bg-emerald-800 transition-colors shadow-md shadow-emerald-700/15"
              aria-label="Tanya Admin via WhatsApp"
              title="Tanya Admin via WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="lg:hidden inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-colors"
              aria-label="Buka menu navigasi"
              aria-expanded={isOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer (rendered outside sticky backdrop-blur header so fixed inset-0 covers full viewport) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-emerald-950/95 backdrop-blur-md lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
        >
          <div className="flex flex-col h-full max-w-lg mx-auto p-5 sm:p-6 overflow-y-auto">
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-emerald-800">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 min-w-0"
              >
                <Image
                  src="/logo.png"
                  alt={`Logo ${siteConfig.namaSekolah}`}
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain bg-white rounded-lg p-0.5 shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-base font-bold text-white truncate">
                    {siteConfig.namaSekolah}
                  </span>
                  <span className="text-xs text-emerald-300 truncate">
                    {siteConfig.tagline}
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl bg-emerald-800 text-white hover:bg-emerald-700 transition-colors shrink-0"
                aria-label="Tutup menu navigasi"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-2 py-6">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center min-h-12 px-4 py-3 text-base font-semibold rounded-xl transition-colors",
                      active
                        ? "bg-emerald-800 text-amber-300"
                        : "text-white hover:bg-emerald-800/60"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto space-y-3 pt-6 border-t border-emerald-800">
              <Link
                href="/ppdb"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 min-h-12 px-5 py-3.5 bg-amber-600 text-white text-base font-bold rounded-xl text-center hover:bg-amber-700 transition-colors shadow-lg"
              >
                <CalendarCheck className="w-5 h-5" />
                Info PPDB {siteConfig.ppdb.tahunAjaran}
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 min-h-12 px-5 py-3.5 bg-emerald-700 text-white text-base font-semibold rounded-xl text-center hover:bg-emerald-600 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Tanya Admin ({siteConfig.kontak.telepon})
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
