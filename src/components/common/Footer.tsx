import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight">MI Al-Khoriyah BANI YUSUF</span>
            </div>
            <p className="text-emerald-200 text-sm leading-relaxed max-w-xs">
              Madrasah Ibtidaiyah yang mengedepankan pembentukan karakter Islami, akademik unggul, dan lingkungan belajar yang aman.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-lg bg-emerald-800 flex items-center justify-center hover:bg-emerald-700"><span className="text-xs font-bold">IG</span></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-emerald-800 flex items-center justify-center hover:bg-emerald-700"><span className="text-xs font-bold">YT</span></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-emerald-800 flex items-center justify-center hover:bg-emerald-700"><span className="text-xs font-bold">TT</span></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-emerald-800 flex items-center justify-center hover:bg-emerald-700"><span className="text-xs font-bold">FB</span></a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-6">Navigasi Cepat</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-emerald-200 text-sm hover:text-emerald-400">Beranda</Link></li>
              <li><Link href="/profil" className="text-emerald-200 text-sm hover:text-emerald-400">Profil Madrasah</Link></li>
              <li><Link href="/program" className="text-emerald-200 text-sm hover:text-emerald-400">Program & Kurikulum</Link></li>
              <li><Link href="/fasilitas" className="text-emerald-200 text-sm hover:text-emerald-400">Fasilitas</Link></li>
              <li><Link href="/warta" className="text-emerald-200 text-sm hover:text-emerald-400">Warta & Prestasi</Link></li>
              <li><Link href="/ppdb" className="text-emerald-200 text-sm hover:text-emerald-400">PPDB Online</Link></li>
              <li><Link href="/kontak" className="text-emerald-200 text-sm hover:text-emerald-400">Kontak & Lokasi</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-6">Kontak Kami</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-emerald-200 text-sm">Alamat</p>
                  <p className="text-emerald-300 text-sm max-w-xs">Jl. Raya Bani Yusuf, Kec. Al Khoriyah</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-emerald-200 text-sm">Telepon</p>
                  <p className="text-emerald-300 text-sm">+62 812 3456 7890</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-emerald-200 text-sm">Email</p>
                  <p className="text-emerald-300 text-sm">info@mialkhoriyah.sch.id</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-emerald-200 text-sm">Jam Operasional</p>
                  <p className="text-emerald-300 text-sm">Senin - Jumat: 07:00 - 15:00 WIB</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-emerald-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-emerald-400">
            <p>&copy; 2026 MI Al-Khoriyah BANI YUSUF. Hak Cipta Dilindungi.</p>
            <p>Dengan ❤️ untuk generasi Qur'ani</p>
          </div>
        </div>
      </div>
    </footer>
  );
}