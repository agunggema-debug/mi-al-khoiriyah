import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { WhatsAppFloating } from "@/components/common/WhatsAppFloating";
import { siteConfig } from "@/lib/cms";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#047857",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.namaSekolah} - Madrasah Ibtidaiyah ${siteConfig.akreditasi}`,
    template: `%s | ${siteConfig.namaSekolah}`,
  },
  description: `Website resmi ${siteConfig.namaSekolah}. ${siteConfig.deskripsiSingkat} Info PPDB T.A. ${siteConfig.ppdb.tahunAjaran}.`,
  keywords: [
    "MI Al-Khoriyah BANI YUSUF",
    "Madrasah Ibtidaiyah Batujajar",
    "PPDB Madrasah",
    "Sekolah Dasar Islam",
    "Tahfidz Anak",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.siteUrl,
    siteName: siteConfig.namaSekolah,
    title: `${siteConfig.namaSekolah} - ${siteConfig.tagline}`,
    description: `${siteConfig.deskripsiSingkat} PPDB T.A. ${siteConfig.ppdb.tahunAjaran} telah dibuka.`,
    images: [
      {
        url: "/images/hero-madrasah.png",
        width: 1200,
        height: 840,
        alt: `${siteConfig.namaSekolah} - Portal Resmi & PPDB`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.namaSekolah} - ${siteConfig.tagline}`,
    description: siteConfig.deskripsiSingkat,
    images: ["/images/hero-madrasah.png"],
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAF9] text-emerald-950">
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <WhatsAppFloating />
      </body>
    </html>
  );
}
