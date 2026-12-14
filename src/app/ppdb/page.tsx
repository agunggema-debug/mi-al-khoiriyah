"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Users, CheckCircle, Mail, ArrowRight } from "lucide-react";

const ppdbSchema = z.object({
  namaSiswa: z.string().min(2, "Nama minimal 2 karakter"),
  nik: z.string().min(16, "NIK harus 16 digit").max(16),
  tempatLahir: z.string().min(2, "Tempat lahir wajib diisi"),
  tanggalLahir: z.string().min(1, "Tanggal lahir wajib diisi"),
  jenisKelamin: z.enum(["L", "P"]),
  asalTk: z.string().min(2, "Asal TK/RA wajib diisi"),
  namaAyah: z.string().min(2, "Nama ayah wajib diisi"),
  namaIbu: z.string().min(2, "Nama ibu wajib diisi"),
  noWhatsapp: z.string().min(10, "Nomor WhatsApp minimal 10 digit"),
  alamat: z.string().min(10, "Alamat minimal 10 karakter"),
});

type PpdbFormData = z.infer<typeof ppdbSchema>;

export default function PpdbPage() {
  const [registrasi, setRegistrasi] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PpdbFormData>({ resolver: zodResolver(ppdbSchema) });

  const onSubmit = (data: PpdbFormData) => {
    setSubmitting(true);
    setTimeout(() => {
      setRegistrasi("PPDB" + Date.now().toString().slice(-6));
      setSubmitting(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col flex-1">
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-emerald-900 mb-4">Portal PPDB Online</h1>
            <p className="text-emerald-700 max-w-2xl mx-auto">
              Daftarkan anak Anda di MI Al-Khoriyah BANI YUSUF dengan mudah dan cepat.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {["Gelombang 1", "Gelombang 2", "Gelombang 3"].map((g, i) => (
              <div key={g} className={`p-4 rounded-xl border border-border ${i === 0 ? "bg-emerald-100 text-emerald-700" : i === 1 ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-700"} text-center`}>
                <div className="text-xs font-semibold uppercase mb-1">{g}</div>
                <div className={`text-sm font-bold mb-1 ${i === 0 ? "text-emerald-600" : i === 1 ? "text-amber-600" : "text-gray-600"}`}>
                  {i === 0 ? "Dibuka" : i === 1 ? "Segera" : "Tutup"}
                </div>
                <div className="text-xs text-gray-600">01 - 31 Bulan</div>
                <div className="text-xs font-medium text-gray-800">50 Kursi</div>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-emerald-100">
              {registrasi ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6 text-emerald-600">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-emerald-900 mb-2">Pendaftaran Berhasil!</h2>
                  <p className="text-emerald-700 mb-6">
                    Nomor registrasi Anda: <span className="font-mono font-bold text-amber-600">{registrasi}</span>
                  </p>
                  <a
                    href={`https://wa.me/6281234567890?text=Assalamualaikum,%20saya%20ingin%20mengonfirmasi%20pendaftaran%20PPDB%20nomor%20${registrasi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 text-white rounded-xl font-medium hover:bg-amber-700 transition-colors shadow-lg shadow-amber-200"
                  >
                    <Mail className="w-5 h-5" />
                    Konfirmasi ke Admin via WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <h2 className="text-xl font-bold text-emerald-900 mb-2">Formulir Pra-Pendaftaran</h2>
                  <p className="text-emerald-600 text-sm mb-6">
                    Silakan lengkapi data berikut dengan benar dan lengkap.
                  </p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-emerald-800">Nama Lengkap Siswa</label>
                      <input {...register("namaSiswa")} className="px-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Masukkan nama lengkap" />
                      {errors.namaSiswa && <span className="text-xs text-red-500">{errors.namaSiswa.message}</span>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-emerald-800">NIK</label>
                      <input {...register("nik")} className="px-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="16 digit NIK" />
                      {errors.nik && <span className="text-xs text-red-500">{errors.nik.message}</span>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-emerald-800">Tempat Lahir</label>
                      <input {...register("tempatLahir")} className="px-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" />
                      {errors.tempatLahir && <span className="text-xs text-red-500">{errors.tempatLahir.message}</span>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-emerald-800">Tanggal Lahir</label>
                      <input type="date" {...register("tanggalLahir")} className="px-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" />
                      {errors.tanggalLahir && <span className="text-xs text-red-500">{errors.tanggalLahir.message}</span>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-emerald-800">Jenis Kelamin</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" {...register("jenisKelamin")} value="L" className="accent-emerald-600" />
                        Laki-laki
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" {...register("jenisKelamin")} value="P" className="accent-emerald-600" />
                        Perempuan
                      </label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-emerald-800">Asal TK/RA</label>
                    <input {...register("asalTk")} className="px-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Nama TK/RA" />
                    {errors.asalTk && <span className="text-xs text-red-500">{errors.asalTk.message}</span>}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-emerald-800">Nama Ayah</label>
                      <input {...register("namaAyah")} className="px-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" />
                      {errors.namaAyah && <span className="text-xs text-red-500">{errors.namaAyah.message}</span>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-emerald-800">Nama Ibu</label>
                      <input {...register("namaIbu")} className="px-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" />
                      {errors.namaIbu && <span className="text-xs text-red-500">{errors.namaIbu.message}</span>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-emerald-800">Nomor WhatsApp</label>
                    <input {...register("noWhatsapp")} className="px-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="081234567890" />
                    {errors.noWhatsapp && <span className="text-xs text-red-500">{errors.noWhatsapp.message}</span>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-emerald-800">Alamat Lengkap</label>
                    <textarea {...register("alamat")} rows={3} className="px-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Masukkan alamat lengkap" />
                    {errors.alamat && <span className="text-xs text-red-500">{errors.alamat.message}</span>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-amber-600 text-white rounded-xl font-bold text-lg hover:bg-amber-700 disabled:opacity-70 transition-colors shadow-lg shadow-amber-200 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "Mengirim..." : (<>
                      <ArrowRight className="w-5 h-5" />
                      Daftar Sekarang
                    </>)}
                  </button>
                </form>
              )}
            </div>

            <div className="mt-12 p-6 rounded-xl border border-emerald-200 bg-emerald-50">
              <h3 className="text-lg font-bold text-emerald-900 mb-3">Cek Status Pendaftaran</h3>
              <p className="text-sm text-emerald-700 mb-4">
                Masukkan Nomor Registrasi atau Nomor WhatsApp untuk mengecek status berkas.
              </p>
              <div className="flex gap-2">
                <input type="text" className="flex-1 px-4 py-3 rounded-lg border border-emerald-200 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Nomor Registrasi / WhatsApp" />
                <button className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors">
                  Cek Status
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

