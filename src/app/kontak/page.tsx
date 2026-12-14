"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const kontakSchema = z.object({
  nama: z.string().min(2),
  email: z.string().email(),
  noWhatsapp: z.string().min(10),
  subjek: z.string().min(2),
  pesan: z.string().min(10),
});

type KontakFormData = z.infer<typeof kontakSchema>;

export default function KontakPage() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<KontakFormData>({ resolver: zodResolver(kontakSchema) });

  const onSubmit = (data: KontakFormData) => {
    setSubmitting(true);
    setTimeout(() => { setSent(true); setSubmitting(false); }, 1500);
  };

  return (
    <div className="flex flex-col flex-1">
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-6 h-6 text-emerald-600" />
                <h1 className="text-3xl font-bold text-emerald-900">Kontak & Lokasi</h1>
              </div>
              <p className="text-emerald-700 mb-8 leading-relaxed">
                Silakan hubungi kami untuk informasi lebih lanjut tentang pendaftaran, program, atau kunjungan ke madrasah. Kami siap melayani Anda dengan senyuman.
              </p>


              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-emerald-900">Alamat</h3>
                    <p className="text-emerald-700 text-sm">Jl. Raya Bani Yusuf, Kec. Al Khoriyah, Kab. MI</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-emerald-900">Telepon</h3>
                    <p className="text-emerald-700 text-sm">+62 812 3456 7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-emerald-900">Email</h3>
                    <p className="text-emerald-700 text-sm">info@mialkhoriyah.sch.id</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-emerald-900">Jam Operasional</h3>
                    <p className="text-emerald-700 text-sm">Senin - Jumat: 07:00 - 15:00 WIB</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                <h3 className="font-bold text-emerald-900 mb-2">Media Sosial</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-emerald-600 hover:text-emerald-700 text-sm">Instagram</a>
                  <a href="#" className="text-emerald-600 hover:text-emerald-700 text-sm">YouTube</a>
                  <a href="#" className="text-emerald-600 hover:text-emerald-700 text-sm">TikTok</a>
                  <a href="#" className="text-emerald-600 hover:text-emerald-700 text-sm">Facebook</a>
                </div>
              </div>
            </div>

            <div className="bg-emerald-900 rounded-2xl p-8 text-white">
              <h2 className="text-xl font-bold mb-6">Kirim Pesan ke Kami</h2>
              {sent ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-4 text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <h3 className="text-lg font-bold mb-2">Pesan Terkirim!</h3>
                  <p className="text-emerald-200 text-sm">Admin kami akan segera menanggapi pesan Anda.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-200">Nama Lengkap</label>
                    <input {...register("nama")} className="px-4 py-3 rounded-lg bg-emerald-800/50 border border-emerald-700 text-white focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Masukkan nama" />
                    {errors.nama && <span className="text-xs text-red-200">{errors.nama.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-200">Email</label>
                    <input {...register("email")} type="email" className="px-4 py-3 rounded-lg bg-emerald-800/50 border border-emerald-700 text-white focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="email@example.com" />
                    {errors.email && <span className="text-xs text-red-200">{errors.email.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-200">Nomor WhatsApp</label>
                    <input {...register("noWhatsapp")} className="px-4 py-3 rounded-lg bg-emerald-800/50 border border-emerald-700 text-white focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="081234567890" />
                    {errors.noWhatsapp && <span className="text-xs text-red-200">{errors.noWhatsapp.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-200">Subjek</label>
                    <input {...register("subjek")} className="px-4 py-3 rounded-lg bg-emerald-800/50 border border-emerald-700 text-white focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Subjek pesan" />
                    {errors.subjek && <span className="text-xs text-red-200">{errors.subjek.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-200">Pesan</label>
                    <textarea {...register("pesan")} rows={4} className="px-4 py-3 rounded-lg bg-emerald-800/50 border border-emerald-700 text-white focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Tulis pesan Anda..." />
                    {errors.pesan && <span className="text-xs text-red-200">{errors.pesan.message}</span>}
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-500 disabled:opacity-70 transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "Mengirim..." : (<>
                      <Send className="w-4 h-4" />
                      Kirim Pesan
                    </>)}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-emerald-900 mb-4">Jadwalkan Kunjungan Sekolah</h2>
              <p className="text-emerald-700 mb-6">
                Ingin survei lokasi langsung? Jangan ragu untuk menghubungi admin kami melalui WhatsApp untuk menentukan jadwal kunjungan.
              </p>
            </div>
            <div className="flex-1">
              <a
                href="https://wa.me/6281234567890?text=Assalamualaikum,%20saya%20ingin%20menjadwalkan%20kunjungan%20sekolah%20ke%20MI%20Al-Khoriyah%20BANI%20YUSUF"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-amber-600 text-white text-lg font-bold rounded-xl shadow-xl shadow-amber-200 hover:bg-amber-700 transition-colors"
              >
                <Mail className="w-5 h-5" />
                Jadwalkan Kunjungan
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

