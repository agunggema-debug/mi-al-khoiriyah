"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  FileDown,
  Search,
  ClipboardList,
  Wallet,
  Calendar,
  AlertCircle,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { getWhatsAppUrlForNumber, siteConfig } from "@/lib/cms";
import {
  ppdbSchema,
  type PpdbFormData,
  type PpdbRegistrationRecord,
} from "@/lib/ppdb-store";
import { cn } from "@/lib/utils";

const LOCAL_STORAGE_KEY = "mi_alkhoriyah_ppdb_records";

export function PpdbClient() {
  const [submittedRecord, setSubmittedRecord] =
    useState<PpdbRegistrationRecord | null>(null);
  const [submittedPayload, setSubmittedPayload] =
    useState<PpdbFormData | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Status checker state
  const [statusQuery, setStatusQuery] = useState("");
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [statusResult, setStatusResult] = useState<
    | { found: true; data: PpdbRegistrationRecord }
    | { found: false; message: string }
    | null
  >(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PpdbFormData>({
    resolver: zodResolver(ppdbSchema),
    mode: "onTouched",
  });

  const onSubmit = async (data: PpdbFormData) => {
    setSubmitError(null);
    try {
      const res = await fetch("/api/ppdb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(json.error || "Gagal mengirim formulir pendaftaran.");
        return;
      }

      const record = json.data as PpdbRegistrationRecord;
      try {
        const existingRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
        const existing: PpdbRegistrationRecord[] = existingRaw
          ? JSON.parse(existingRaw)
          : [];
        localStorage.setItem(
          LOCAL_STORAGE_KEY,
          JSON.stringify([record, ...existing].slice(0, 20))
        );
      } catch {
        // Ignore storage errors in private mode
      }

      setSubmittedRecord(record);
      setSubmittedPayload(data);
    } catch {
      setSubmitError(
        "Terjadi gangguan jaringan. Silakan periksa koneksi internet Anda lalu coba lagi."
      );
    }
  };

  const handleCheckStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = statusQuery.trim();
    if (!q) {
      setStatusResult({
        found: false,
        message: "Masukkan Nomor Registrasi atau Nomor WhatsApp terlebih dahulu.",
      });
      return;
    }

    setCheckingStatus(true);
    try {
      const res = await fetch(`/api/ppdb?q=${encodeURIComponent(q)}`);
      if (res.ok) {
        const json = await res.json();
        setStatusResult({ found: true, data: json.data });
        return;
      }

      // Check local browser fallback for recent submissions
      try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (raw) {
          const localRecords: PpdbRegistrationRecord[] = JSON.parse(raw);
          const qUpper = q.toUpperCase();
          const digits = q.replace(/[^\d]/g, "");
          const normalized = digits.startsWith("62")
            ? "0" + digits.slice(2)
            : digits;
          const match = localRecords.find(
            (r) =>
              r.noRegistrasi.toUpperCase() === qUpper ||
              (normalized.length >= 10 &&
                r.noWhatsappNormalized === normalized)
          );
          if (match) {
            setStatusResult({ found: true, data: match });
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      const errJson = await res.json().catch(() => null);
      setStatusResult({
        found: false,
        message:
          errJson?.message ||
          "Data pendaftaran tidak ditemukan. Pastikan nomor registrasi atau nomor WhatsApp sesuai.",
      });
    } catch {
      setStatusResult({
        found: false,
        message: "Tidak dapat terhubung ke server untuk memeriksa status.",
      });
    } finally {
      setCheckingStatus(false);
    }
  };

  const buildWhatsAppSummaryUrl = () => {
    const ppdbWhatsapp =
      siteConfig.ppdb.jadwalPendaftaran.narahubung[0]?.whatsapp ||
      siteConfig.kontak.whatsapp;
    if (!submittedRecord || !submittedPayload) {
      return getWhatsAppUrlForNumber(ppdbWhatsapp);
    }
    const msg = [
      `Assalamualaikum Panitia PPDB ${siteConfig.namaSekolah},`,
      `Saya telah mengisi formulir pra-pendaftaran PPDB T.A. ${siteConfig.ppdb.tahunAjaran} dengan rincian:`,
      ``,
      `• No. Registrasi: ${submittedRecord.noRegistrasi}`,
      `• Nama Calon Siswa: ${submittedPayload.namaSiswa}`,
      `• TTL: ${submittedPayload.tempatLahir}, ${submittedPayload.tanggalLahir}`,
      `• Jenis Kelamin: ${submittedPayload.jenisKelamin === "L" ? "Laki-laki" : "Perempuan"}`,
      `• Asal TK/RA: ${submittedPayload.asalTk}`,
      `• Nama Ayah / Ibu: ${submittedPayload.namaAyah} / ${submittedPayload.namaIbu}`,
      `• No. WhatsApp: ${submittedPayload.noWhatsapp}`,
      `• Alamat: ${submittedPayload.alamat}`,
      ``,
      `Mohon informasi langkah verifikasi berkas selanjutnya. Terima kasih.`,
    ].join("\n");
    return getWhatsAppUrlForNumber(ppdbWhatsapp, msg);
  };

  return (
    <div className="space-y-14">
      {/* Banner Header & Download Brochure */}
      <div className="bg-white border-b border-emerald-100 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                PPDB Tahun Ajaran {siteConfig.ppdb.tahunAjaran} &bull;{" "}
                {siteConfig.ppdb.statusGlobal}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950">
                Portal Penerimaan Peserta Didik Baru (PPDB)
              </h1>
              <p className="text-emerald-900/80 text-base leading-relaxed">
                Daftarkan putra-putri Anda di {siteConfig.namaSekolah} secara
                online. Dapatkan nomor registrasi langsung dan konfirmasi mudah
                melalui WhatsApp resmi panitia.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
              <a
                href={siteConfig.ppdb.brosurUrl}
                download="Brosur-PPDB-MI-Al-Khoriyah.pdf"
                className="inline-flex items-center justify-center gap-2.5 min-h-12 px-5 sm:px-6 py-3.5 rounded-xl bg-emerald-700 text-white font-bold text-sm hover:bg-emerald-800 transition-colors shadow-md w-full sm:w-auto"
              >
                <FileDown className="w-5 h-5 shrink-0" />
                <span>Unduh Brosur Digital (PDF)</span>
              </a>
              <a
                href="#cek-status"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-5 sm:px-6 py-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold text-sm hover:bg-emerald-100 transition-colors w-full sm:w-auto"
              >
                <Search className="w-4 h-4 shrink-0" />
                <span>Cek Status Pendaftaran</span>
              </a>
            </div>
          </div>

          {/* Jadwal, Tempat & Kontak Pendaftaran Resmi */}
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-emerald-950 text-white shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-800 flex items-center justify-center text-amber-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1">
                    Jadwal Pendaftaran
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white">
                    {siteConfig.ppdb.jadwalPendaftaran.hariJam}
                  </p>
                  <p className="text-xs text-emerald-200/80 mt-0.5">
                    Layanan pendaftaran langsung &amp; konsultasi tatap muka
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-800 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1">
                    Tempat Pendaftaran
                  </p>
                  <p className="text-sm font-semibold text-white leading-relaxed break-words">
                    {siteConfig.ppdb.jadwalPendaftaran.tempat}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-800 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                    Hubungi Panitia PPDB
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {siteConfig.ppdb.jadwalPendaftaran.narahubung.map((cp) => (
                      <a
                        key={cp.tel}
                        href={getWhatsAppUrlForNumber(
                          cp.whatsapp,
                          `Assalamualaikum Panitia PPDB ${siteConfig.namaSekolah}, saya ingin menanyakan informasi pendaftaran T.A. ${siteConfig.ppdb.tahunAjaran}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-10 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs sm:text-sm font-bold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{cp.display}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Jadwal Gelombang & Kuota */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-8">
            {siteConfig.ppdb.gelombang.map((g, idx) => {
              const badgeStyles =
                g.status === "Dibuka"
                  ? "bg-emerald-700 text-white"
                  : g.status === "Segera"
                  ? "bg-amber-600 text-white"
                  : "bg-slate-200 text-slate-700";

              const cardStyles =
                g.status === "Dibuka"
                  ? "bg-emerald-50 border-emerald-300 ring-2 ring-emerald-600/15"
                  : g.status === "Segera"
                  ? "bg-amber-50/70 border-amber-200"
                  : "bg-slate-50 border-slate-200 opacity-85";

              return (
                <div
                  key={g.id}
                  className={cn(
                    "p-5 rounded-2xl border flex flex-col justify-between",
                    cardStyles,
                    idx === 2 && "sm:col-span-2 lg:col-span-1"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-950">
                        {g.nama}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${badgeStyles}`}
                      >
                        {g.status}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-emerald-900 mb-1">
                      {g.jadwal}
                    </p>
                    <p className="text-xs text-emerald-800/80 mb-4">
                      {g.keterangan}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-black/5 flex items-center justify-between text-xs font-bold">
                    <span className="text-emerald-900">
                      Kuota: {g.kuota} Kursi
                    </span>
                    <span
                      className={
                        g.status === "Dibuka"
                          ? "text-amber-700"
                          : "text-emerald-700"
                      }
                    >
                      Sisa {g.sisaKursi} Kursi
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline Alur Pendaftaran 1-5 (FR-07) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
            5 Langkah Mudah
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
            Alur Pendaftaran PPDB T.A. {siteConfig.ppdb.tahunAjaran}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {siteConfig.ppdb.alurPendaftaran.map((item, idx) => (
            <div
              key={item.step}
              className={cn(
                "p-5 rounded-2xl bg-white border border-emerald-100 shadow-xs relative",
                idx === 4 && "sm:col-span-2 lg:col-span-1"
              )}
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center mb-3">
                {item.step}
              </div>
              <h3 className="font-bold text-emerald-950 text-sm mb-1.5">
                {item.judul}
              </h3>
              <p className="text-xs text-emerald-900/75 leading-relaxed">
                {item.deskripsi}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Formulir Pendaftaran + Syarat & Rincian Biaya */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 grid lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-emerald-100">
            {submittedRecord ? (
              <div className="text-center py-6 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-700">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-emerald-950 mb-1">
                    Pra-Pendaftaran Berhasil!
                  </h2>
                  <p className="text-sm text-emerald-800">
                    Simpan nomor registrasi di bawah ini untuk pengecekan status
                    berkas.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 inline-block">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">
                    Nomor Registrasi Unik
                  </p>
                  <p className="text-xl sm:text-2xl font-mono font-extrabold text-amber-700 break-all">
                    {submittedRecord.noRegistrasi}
                  </p>
                </div>

                {submittedPayload && (
                  <div className="text-left p-5 rounded-2xl bg-[#FAFAF9] border border-emerald-100 text-sm space-y-2">
                    <p className="font-bold text-emerald-950 border-b border-emerald-100 pb-2">
                      Ringkasan Data Calon Siswa
                    </p>
                    <p>
                      <span className="text-emerald-700">Nama Siswa:</span>{" "}
                      <strong>{submittedPayload.namaSiswa}</strong>
                    </p>
                    <p>
                      <span className="text-emerald-700">Asal TK/RA:</span>{" "}
                      <strong>{submittedPayload.asalTk}</strong>
                    </p>
                    <p>
                      <span className="text-emerald-700">Orang Tua/Wali:</span>{" "}
                      <strong>
                        {submittedPayload.namaAyah} / {submittedPayload.namaIbu}
                      </strong>
                    </p>
                    <p>
                      <span className="text-emerald-700">No. WhatsApp:</span>{" "}
                      <strong>{submittedPayload.noWhatsapp}</strong>
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={buildWhatsAppSummaryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3.5 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/20"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Konfirmasi ke Admin via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRecord(null);
                      setSubmittedPayload(null);
                      reset();
                    }}
                    className="inline-flex items-center justify-center min-h-12 px-5 py-3.5 rounded-xl border border-emerald-200 text-emerald-800 font-bold text-sm hover:bg-emerald-50 cursor-pointer"
                  >
                    Daftarkan Siswa Lain
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-950 mb-1">
                    Formulir Pra-Pendaftaran Online
                  </h2>
                  <p className="text-emerald-800/80 text-sm">
                    Tahun Ajaran {siteConfig.ppdb.tahunAjaran} &bull; Isi data
                    calon siswa dan orang tua dengan benar.
                  </p>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="ppdb-website">Website</label>
                  <input
                    id="ppdb-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="namaSiswa"
                      className="block text-sm font-semibold text-emerald-950"
                    >
                      Nama Lengkap Siswa *
                    </label>
                    <input
                      id="namaSiswa"
                      {...register("namaSiswa")}
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                      placeholder="Sesuai Akta Kelahiran"
                    />
                    {errors.namaSiswa && (
                      <p className="text-xs text-red-600 font-medium">
                        {errors.namaSiswa.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="nik"
                      className="block text-sm font-semibold text-emerald-950"
                    >
                      NIK Calon Siswa (16 Digit) *
                    </label>
                    <input
                      id="nik"
                      inputMode="numeric"
                      maxLength={16}
                      {...register("nik")}
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                      placeholder="3217xxxxxxxxxxxx"
                    />
                    {errors.nik && (
                      <p className="text-xs text-red-600 font-medium">
                        {errors.nik.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="tempatLahir"
                      className="block text-sm font-semibold text-emerald-950"
                    >
                      Tempat Lahir *
                    </label>
                    <input
                      id="tempatLahir"
                      {...register("tempatLahir")}
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                      placeholder="Contoh: Bandung"
                    />
                    {errors.tempatLahir && (
                      <p className="text-xs text-red-600 font-medium">
                        {errors.tempatLahir.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="tanggalLahir"
                      className="block text-sm font-semibold text-emerald-950"
                    >
                      Tanggal Lahir *
                    </label>
                    <input
                      id="tanggalLahir"
                      type="date"
                      {...register("tanggalLahir")}
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                    />
                    {errors.tanggalLahir && (
                      <p className="text-xs text-red-600 font-medium">
                        {errors.tanggalLahir.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="block text-sm font-semibold text-emerald-950">
                      Jenis Kelamin *
                    </span>
                    <div className="flex gap-4 min-h-11 items-center">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-emerald-900">
                        <input
                          type="radio"
                          {...register("jenisKelamin")}
                          value="L"
                          className="w-4 h-4 accent-emerald-700"
                        />
                        Laki-laki
                      </label>
                      <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-emerald-900">
                        <input
                          type="radio"
                          {...register("jenisKelamin")}
                          value="P"
                          className="w-4 h-4 accent-emerald-700"
                        />
                        Perempuan
                      </label>
                    </div>
                    {errors.jenisKelamin && (
                      <p className="text-xs text-red-600 font-medium">
                        {errors.jenisKelamin.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="asalTk"
                      className="block text-sm font-semibold text-emerald-950"
                    >
                      Asal TK / RA *
                    </label>
                    <input
                      id="asalTk"
                      {...register("asalTk")}
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                      placeholder="Nama TK / RA / PAUD asal"
                    />
                    {errors.asalTk && (
                      <p className="text-xs text-red-600 font-medium">
                        {errors.asalTk.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="namaAyah"
                      className="block text-sm font-semibold text-emerald-950"
                    >
                      Nama Ayah *
                    </label>
                    <input
                      id="namaAyah"
                      {...register("namaAyah")}
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                      placeholder="Nama lengkap ayah"
                    />
                    {errors.namaAyah && (
                      <p className="text-xs text-red-600 font-medium">
                        {errors.namaAyah.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="namaIbu"
                      className="block text-sm font-semibold text-emerald-950"
                    >
                      Nama Ibu *
                    </label>
                    <input
                      id="namaIbu"
                      {...register("namaIbu")}
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                      placeholder="Nama lengkap ibu"
                    />
                    {errors.namaIbu && (
                      <p className="text-xs text-red-600 font-medium">
                        {errors.namaIbu.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="noWhatsapp"
                    className="block text-sm font-semibold text-emerald-950"
                  >
                    Nomor WhatsApp Aktif Orang Tua *
                  </label>
                  <input
                    id="noWhatsapp"
                    type="tel"
                    inputMode="tel"
                    {...register("noWhatsapp")}
                    className="w-full min-h-11 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                    placeholder="081234567890"
                  />
                  {errors.noWhatsapp && (
                    <p className="text-xs text-red-600 font-medium">
                      {errors.noWhatsapp.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="alamat"
                    className="block text-sm font-semibold text-emerald-950"
                  >
                    Alamat Lengkap *
                  </label>
                  <textarea
                    id="alamat"
                    rows={3}
                    {...register("alamat")}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                    placeholder="Jalan, RT/RW, Desa/Kelurahan, Kecamatan"
                  />
                  {errors.alamat && (
                    <p className="text-xs text-red-600 font-medium">
                      {errors.alamat.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-12 py-3.5 bg-amber-600 text-white rounded-xl font-bold text-base hover:bg-amber-700 disabled:opacity-60 transition-colors shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    "Memproses Pendaftaran..."
                  ) : (
                    <>
                      <span>Kirim Formulir Pra-Pendaftaran</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: Cek Status + Syarat + Rincian Biaya */}
        <div className="lg:col-span-5 space-y-6">
          {/* Cek Status Pendaftaran (FR-07) */}
          <div
            id="cek-status"
            className="p-6 rounded-3xl border border-emerald-200 bg-emerald-50 shadow-xs"
          >
            <h2 className="text-lg font-extrabold text-emerald-950 mb-1.5 flex items-center gap-2">
              <Search className="w-5 h-5 text-emerald-700" />
              <span>Cek Status Pendaftaran</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-800 mb-4">
              Masukkan Nomor Registrasi (misal: <code>PPDB-2027-001</code>) atau
              Nomor WhatsApp yang didaftarkan.
            </p>
            <form onSubmit={handleCheckStatus} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={statusQuery}
                onChange={(e) => setStatusQuery(e.target.value)}
                aria-label="Nomor Registrasi atau Nomor WhatsApp"
                className="flex-1 min-h-11 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 outline-none text-sm"
                placeholder="PPDB-2027-001 / 0812..."
              />
              <button
                type="submit"
                disabled={checkingStatus}
                className="min-h-11 px-5 py-2.5 bg-emerald-700 text-white rounded-xl font-bold text-sm hover:bg-emerald-800 disabled:opacity-60 transition-colors cursor-pointer shrink-0"
              >
                {checkingStatus ? "Mencari..." : "Cek Status"}
              </button>
            </form>

            {statusResult && (
              <div
                className={cn(
                  "mt-4 p-4 rounded-2xl border text-sm",
                  statusResult.found
                    ? "bg-white border-emerald-200"
                    : "bg-amber-50 border-amber-200 text-amber-900"
                )}
              >
                {statusResult.found ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-emerald-800 text-xs">
                        {statusResult.data.noRegistrasi}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        {statusResult.data.statusBerkas}
                      </span>
                    </div>
                    <p className="font-bold text-emerald-950">
                      {statusResult.data.namaSiswa}
                    </p>
                    <p className="text-xs text-emerald-800">
                      Asal: {statusResult.data.asalTk} &bull;{" "}
                      {statusResult.data.gelombang}
                    </p>
                    <p className="text-xs text-emerald-900/80 pt-2 border-t border-emerald-100">
                      {statusResult.data.catatan}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm font-medium">
                    {statusResult.message}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Syarat Pendaftaran */}
          <div className="p-6 rounded-3xl bg-white border border-emerald-100 shadow-xs">
            <h2 className="text-lg font-extrabold text-emerald-950 mb-4 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-emerald-700" />
              <span>Persyaratan Pendaftaran</span>
            </h2>
            <ul className="space-y-2.5">
              {siteConfig.ppdb.syaratPendaftaran.map((syarat) => (
                <li
                  key={syarat}
                  className="flex items-start gap-2.5 text-sm text-emerald-900/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{syarat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Transparansi Rincian Biaya */}
          <div className="p-6 rounded-3xl bg-white border border-emerald-100 shadow-xs">
            <h2 className="text-lg font-extrabold text-emerald-950 mb-4 flex items-center gap-2">
              <Wallet className="w-5 h-5 text-amber-600" />
              <span>Transparansi Estimasi Biaya</span>
            </h2>
            <div className="space-y-3">
              {siteConfig.ppdb.rincianBiaya.map((b) => (
                <div
                  key={b.item}
                  className="p-3.5 rounded-xl bg-[#FAFAF9] border border-emerald-100"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-3">
                    <p className="text-sm font-bold text-emerald-950">
                      {b.item}
                    </p>
                    <span className="text-sm font-extrabold text-amber-700 sm:whitespace-nowrap">
                      {b.nominal}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-700 mt-1">{b.catatan}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
