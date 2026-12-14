"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Mail, Phone, Calendar, ChevronDown, Building2, GraduationCap, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/program", label: "Program" },
  { href: "/fasilitas", label: "Fasilitas" },
  { href: "/warta", label: "Warta & Prestasi" },
  { href: "/ppdb", label: "PPDB" },
  { href: "/kontak", label: "Kontak" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll for sticky header styling
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 20);
    });
  }

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
            : "bg-transparent"
        )}
      >
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-xl font-bold text-emerald-900 tracking-tight">
                MI Al-Khoriyah
              </span>
              <span className="text-xs font-medium text-emerald-600 uppercase tracking-wider">
                BANI YUSUF
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-emerald-900 hover:text-emerald-600 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/ppdb" className="px-5 py-2.5 bg-amber-600 text-white rounded-xl text-sm font-medium hover:bg-amber-700 transition-colors shadow-lg shadow-amber-200">
              Info PPDB
            </Link>
          </div>

          {/* Mobile Menu Button & WhatsApp */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block p-2.5 bg-emerald-600 rounded-lg text-white hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
              aria-label="WhatsApp Admin"
            >
              <Mail className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden p-2.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="fixed inset-0 z-40 bg-emerald-900/95 backdrop-blur-sm lg:hidden">
            <div className="flex flex-col h-full p-6 md:p-8">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white">
                    MI Al-Khoriyah
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg bg-emerald-800 text-white hover:bg-emerald-700 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-6 py-4 text-xl font-medium text-white hover:bg-emerald-800/50 rounded-xl transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto pt-8">
                <Link
                  href="/ppdb"
                  className="block px-6 py-4 bg-amber-600 text-white text-xl font-center rounded-xl text-center font-medium hover:bg-amber-700 transition-colors shadow-lg shadow-amber-200"
                >
                  Info PPDB
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}