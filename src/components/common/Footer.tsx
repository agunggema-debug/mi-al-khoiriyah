import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/lib/cms";

export default async function Footer() {
  "use cache";
  cacheLife("max");

  return (
    <footer className="bg-emerald-950 text-white pt-14 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt={`Logo Resmi ${siteConfig.namaSekolah}`} width={52} height={52} className="h-13 w-13 object-contain bg-white rounded-xl p-1 shrink-0" />
              <div>
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">{siteConfig.namaSekolah}</h2>
                <p className="text-xs text-emerald-300 font-medium">{siteConfig.yayasan}</p>
              </div>
            </div>
            <p className="text-emerald-100/80 text-sm leading-relaxed max-w-md">{siteConfig.deskripsiSingkat}</p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {siteConfig.sosialMedia.map((sos) => (
                <a
                  key={sos.name}
                  href={sos.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${sos.name} ${siteConfig.namaSekolah}`}
                  className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-xl bg-emerald-900 border border-emerald-800 text-emerald-100 hover:bg-emerald-800 hover:text-white transition-colors text-xs font-semibold"
                >
                  <span>{sos.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-5">Navigasi Cepat</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="inline-flex items-center min-h-9 text-emerald-100/85 text-sm hover:text-amber-300 transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/profil" className="inline-flex items-center min-h-9 text-emerald-100/85 text-sm hover:text-amber-300 transition-colors">
                  Profil Madrasah
                </Link>
              </li>
              <li>
                <Link href="/program" className="inline-flex items-center min-h-9 text-emerald-100/85 text-sm hover:text-amber-300 transition-colors">
                  Program &amp; Kurikulum
                </Link>
              </li>
              <li>
                <Link href="/fasilitas" className="inline-flex items-center min-h-9 text-emerald-100/85 text-sm hover:text-amber-300 transition-colors">
                  Fasilitas
                </Link>
              </li>
              <li>
                <Link href="/warta" className="inline-flex items-center min-h-9 text-emerald-100/85 text-sm hover:text-amber-300 transition-colors">
                  Warta &amp; Prestasi
                </Link>
              </li>
              <li>
                <Link href="/ppdb" className="inline-flex items-center min-h-9 text-amber-300 font-semibold text-sm hover:text-amber-200 transition-colors">
                  PPDB T.A. {siteConfig.ppdb.tahunAjaran}
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="inline-flex items-center min-h-9 text-emerald-100/85 text-sm hover:text-amber-300 transition-colors">
                  Kontak &amp; Lokasi
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-5">Kontak Resmi</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-white text-xs font-semibold uppercase tracking-wide">Alamat Madrasah</p>
                  <p className="text-emerald-100/80 text-sm break-words">{siteConfig.kontak.alamat}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-white text-xs font-semibold uppercase tracking-wide">Telepon / WhatsApp</p>
                  <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="text-emerald-100/85 text-sm hover:text-amber-300 transition-colors break-words">
                    {siteConfig.kontak.telepon}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-white text-xs font-semibold uppercase tracking-wide">Email Resmi</p>
                  <a href={`mailto:${siteConfig.kontak.email}`} className="text-emerald-100/85 text-sm hover:text-amber-300 transition-colors break-all">
                    {siteConfig.kontak.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-white text-xs font-semibold uppercase tracking-wide">Jam Pelayanan &amp; PPDB</p>
                  <p className="text-emerald-100/80 text-sm">{siteConfig.kontak.jamOperasional}</p>
                  <p className="text-emerald-200/75 text-xs mt-0.5">{siteConfig.kontak.jamSabtu}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-900 pt-7">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-emerald-300/80 text-center md:text-left">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.namaSekolah}. Hak Cipta Dilindungi.
            </p>
            <p>
              NPSN: {siteConfig.npsn} &bull; {siteConfig.akreditasi} &bull; Generasi Qur&apos;ani &amp; Berprestasi
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
