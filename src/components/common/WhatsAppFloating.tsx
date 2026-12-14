"use client";

import { Mail } from "lucide-react";
import Link from "next/link";

export function WhatsAppFloating() {
  return (
    <Link
      href="https://wa.me/6281234567890?text=Assalamualaikum,%20saya%20bertanya%20tentang%20PPDB%20MI%20Al-Khoriyah%20BANI%20YUSUF"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] p-3 bg-green-500 text-white rounded-full shadow-2xl shadow-green-200 hover:bg-green-600 transition-all transform hover:scale-110 flex items-center gap-2"
      aria-label="Chat via WhatsApp"
    >
      <Mail className="w-6 h-6" />
      <span className="hidden sm:block text-sm font-medium">WhatsApp</span>
    </Link>
  );
}