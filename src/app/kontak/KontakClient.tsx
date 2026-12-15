"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ExternalLink,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { getWhatsAppUrl, getWhatsAppUrlForNumber, siteConfig } from "@/lib/cms";
import { indonesianPhoneRegex } from "@/lib/ppdb-store";

const kontakSchema = z.object({
  nama: z.string().trim().min(2, "Nama minimal 2 karakter"),
  email: z.string().trim().email("Format email tidak valid"),
  noWhatsapp: z
    .string()
    .trim()
    .regex(indonesianPhoneRegex, "Format nomor WhatsApp Indonesia tidak valid"),
  subjek: z.string().trim().min(2, "Subjek pesan wajib diisi"),
  pesan: z.string().trim().min(10, "Pesan minimal 10 karakter"),
  website: z.string().optional(),
});

type KontakFormData = z.infer<typeof kontakSchema>;

export function KontakClient() {
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<KontakFormData>({
    resolver: zodResolver(kontakSchema),
    mode: "onTouched",
  });

  const onSubmit = async (data: KontakFormData) => {
    setSubmitError(null);
    try {
      const res = await fetch("/api/kontak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(json.error || "Gagal mengirim pesan.");
        return;
      }
      setSent(true);
    } catch {
      setSubmitError("Terjadi gangguan jaringan. Silakan coba lagi.");
    }
  };

  return (
    <div className="space-y-12">
      <section className="py-12 lg:py-16 bg-white border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
                <MapPin className="w-3.5 h-3.5" />
                Hubungi Madrasah
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mb-3">
                Kontak &amp; Lokasi Madrasah
              </h1>
              <p className="text-emerald-900/80 text-sm sm:text-base leading-relaxed">
                Silakan hubungi tata usaha atau panitia PPDB kami untuk
                pertanyaan seputar kurikulum, biaya, maupun penjadwalan survei
                lokasi (School Tour).
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 sm:gap-4 p-4 rounded-2xl bg-[#FAFAF9] border border-emerald-100">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-bold text-emerald-950 text-sm">Alamat</h2>
                  <p className="text-emerald-900/80 text-sm break-words">
                    {siteConfig.kontak.alamat}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4 p-4 rounded-2xl bg-[#FAFAF9] border border-emerald-100">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-bold text-emerald-950 text-sm">
                    Telepon &amp; WhatsApp Resmi Website
                  </h2>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-emerald-800 font-semibold text-sm hover:text-amber-700 transition-colors break-words"
                  >
                    {siteConfig.kontak.telepon}
                  </a>
                  <p className="text-xs text-emerald-800/80 mt-1">
                    Narahubung PPDB:{" "}
                    {siteConfig.ppdb.jadwalPendaftaran.narahubung.map((cp, i) => (
                      <span key={cp.tel}>
                        {i > 0 && " / "}
                        <a
                          href={getWhatsAppUrlForNumber(cp.whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline underline-offset-2 hover:text-amber-700"
                        >
                          {cp.display}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4 p-4 rounded-2xl bg-[#FAFAF9] border border-emerald-100">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-bold text-emerald-950 text-sm">Email</h2>
                  <a
                    href={`mailto:${siteConfig.kontak.email}`}
                    className="text-emerald-900/80 text-sm hover:text-amber-700 transition-colors break-all"
                  >
                    {siteConfig.kontak.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4 p-4 rounded-2xl bg-[#FAFAF9] border border-emerald-100">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-bold text-emerald-950 text-sm">
                    Jam Pelayanan &amp; Jadwal Pendaftaran PPDB
                  </h2>
                  <p className="text-emerald-900/80 text-sm">
                    {siteConfig.kontak.jamOperasional}
                  </p>
                  <p className="text-emerald-800/80 text-xs mt-0.5 font-medium">
                    {siteConfig.kontak.jamSabtu}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200">
              <h2 className="font-bold text-emerald-950 text-sm mb-3">
                Media Sosial Resmi
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {siteConfig.sosialMedia.map((sos) => (
                  <a
                    key={sos.name}
                    href={sos.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-bold hover:bg-emerald-100 transition-colors"
                  >
                    <span>{sos.name}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Message Form */}
          <div className="lg:col-span-6 bg-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
            <h2 className="text-xl sm:text-2xl font-bold mb-2">
              Kirim Pesan ke Madrasah
            </h2>
            <p className="text-emerald-200/85 text-sm mb-6">
              Pertanyaan Anda akan segera ditindaklanjuti oleh admin tata usaha
              pada jam kerja.
            </p>

            {sent ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-700 flex items-center justify-center mx-auto text-white">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Pesan Berhasil Terkirim!</h3>
                <p className="text-emerald-200 text-sm max-w-sm mx-auto">
                  Terima kasih telah menghubungi {siteConfig.namaSekolah}. Admin
                  kami akan segera merespons melalui WhatsApp atau email Anda.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    reset();
                  }}
                  className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-xl bg-emerald-800 text-white text-sm font-bold hover:bg-emerald-700 cursor-pointer"
                >
                  Kirim Pesan Lainnya
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
                noValidate
              >
                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-900/60 border border-red-400 text-red-100 text-sm flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="kontak-website">Website</label>
                  <input
                    id="kontak-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="kontak-nama"
                    className="block text-sm font-semibold text-emerald-100"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="kontak-nama"
                    {...register("nama")}
                    className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-emerald-900/70 border border-emerald-700 text-white placeholder:text-emerald-400/70 focus:ring-2 focus:ring-amber-500 outline-none text-sm"
                    placeholder="Nama Bapak/Ibu"
                  />
                  {errors.nama && (
                    <p className="text-xs text-amber-300">
                      {errors.nama.message}
                    </p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="kontak-email"
                      className="block text-sm font-semibold text-emerald-100"
                    >
                      Email *
                    </label>
                    <input
                      id="kontak-email"
                      type="email"
                      {...register("email")}
                      className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-emerald-900/70 border border-emerald-700 text-white placeholder:text-emerald-400/70 focus:ring-2 focus:ring-amber-500 outline-none text-sm"
                      placeholder="nama@email.com"
                    />
                    {errors.email && (
                      <p className="text-xs text-amber-300">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="kontak-wa"
                      className="block text-sm font-semibold text-emerald-100"
                    >
                      Nomor WhatsApp *
                    </label>
                    <input
                      id="kontak-wa"
                      type="tel"
                      {...register("noWhatsapp")}
                      className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-emerald-900/70 border border-emerald-700 text-white placeholder:text-emerald-400/70 focus:ring-2 focus:ring-amber-500 outline-none text-sm"
                      placeholder="081234567890"
                    />
                    {errors.noWhatsapp && (
                      <p className="text-xs text-amber-300">
                        {errors.noWhatsapp.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="kontak-subjek"
                    className="block text-sm font-semibold text-emerald-100"
                  >
                    Subjek *
                  </label>
                  <input
                    id="kontak-subjek"
                    {...register("subjek")}
                    className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-emerald-900/70 border border-emerald-700 text-white placeholder:text-emerald-400/70 focus:ring-2 focus:ring-amber-500 outline-none text-sm"
                    placeholder="Contoh: Informasi PPDB / Kunjungan Madrasah"
                  />
                  {errors.subjek && (
                    <p className="text-xs text-amber-300">
                      {errors.subjek.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="kontak-pesan"
                    className="block text-sm font-semibold text-emerald-100"
                  >
                    Pesan *
                  </label>
                  <textarea
                    id="kontak-pesan"
                    rows={4}
                    {...register("pesan")}
                    className="w-full px-4 py-2.5 rounded-xl bg-emerald-900/70 border border-emerald-700 text-white placeholder:text-emerald-400/70 focus:ring-2 focus:ring-amber-500 outline-none text-sm"
                    placeholder="Tuliskan pesan atau pertanyaan Anda..."
                  />
                  {errors.pesan && (
                    <p className="text-xs text-amber-300">
                      {errors.pesan.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-12 py-3.5 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-500 disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Mengirim..." : "Kirim Pesan"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Google Maps & School Tour CTA (FR-09) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-8">
        <div className="rounded-3xl overflow-hidden border border-emerald-200 bg-white shadow-sm">
          <div className="p-6 border-b border-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-emerald-950">
                Peta Lokasi {siteConfig.namaSekolah}
              </h2>
              <p className="text-sm text-emerald-800/80">
                {siteConfig.kontak.alamat}
              </p>
            </div>
            <a
              href={siteConfig.kontak.mapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-bold text-sm hover:bg-emerald-800 transition-colors shrink-0"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Buka di Google Maps</span>
            </a>
          </div>
          <div className="w-full h-[260px] sm:h-[340px] lg:h-[400px] bg-emerald-50">
            <iframe
              title={`Peta Lokasi ${siteConfig.namaSekolah}`}
              src={siteConfig.kontak.mapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold text-emerald-950 mb-2">
              Jadwalkan Kunjungan Sekolah (School Tour)
            </h2>
            <p className="text-sm sm:text-base text-emerald-900/80">
              Ingin melihat langsung ruang kelas, mushola, perpustakaan, serta
              berkonsultasi dengan kepala madrasah? Buat janji kunjungan dengan
              admin kami melalui WhatsApp.
            </p>
          </div>
          <a
            href={getWhatsAppUrl(
              `Assalamualaikum, saya ingin menjadwalkan Kunjungan Sekolah (School Tour) ke ${siteConfig.namaSekolah}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3.5 bg-amber-600 text-white text-base font-bold rounded-xl shadow-lg shadow-amber-600/20 hover:bg-amber-700 transition-colors w-full md:w-auto shrink-0"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Jadwalkan Kunjungan (WhatsApp)</span>
          </a>
        </div>
      </section>
    </div>
  );
}
