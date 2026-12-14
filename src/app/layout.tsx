import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { WhatsAppFloating } from "@/components/common/WhatsAppFloating";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "MI Al-Khoriyah BANI YUSUF - Madrasah Ibtidaiyah Terakreditasi",
  description: "Website resmi MI Al-Khoriyah BANI YUSUF. Pendidikan dasar Islami, kurikulum Kemenag & Merdeka, PPDB terbuka tahun ajaran 2027/2028.",
  keywords: "MI Al-Khoriyah, madrasah, PPDB, sekolah dasar Islam, BANI YUSUF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAFAF9] text-emerald-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloating />
      </body>
    </html>
  );
}
