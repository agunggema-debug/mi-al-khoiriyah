import { z } from "zod";
import { siteConfig } from "./cms";

export const indonesianPhoneRegex = /^(?:\+62|62|0)8[1-9][0-9]{7,11}$/;

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.startsWith("62")) return "0" + digits.slice(2);
  return digits;
}

export function sanitizeText(input: string): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const ppdbSchema = z.object({
  namaSiswa: z.string().trim().min(2, "Nama lengkap siswa minimal 2 karakter").max(100),
  nik: z
    .string()
    .trim()
    .regex(/^\d{16}$/, "NIK harus terdiri dari tepat 16 digit angka"),
  tempatLahir: z.string().trim().min(2, "Tempat lahir wajib diisi").max(60),
  tanggalLahir: z.string().trim().min(1, "Tanggal lahir wajib diisi"),
  jenisKelamin: z.enum(["L", "P"], {
    error: "Pilih jenis kelamin calon siswa",
  }),
  asalTk: z.string().trim().min(2, "Asal TK/RA wajib diisi").max(100),
  namaAyah: z.string().trim().min(2, "Nama ayah wajib diisi").max(100),
  namaIbu: z.string().trim().min(2, "Nama ibu wajib diisi").max(100),
  noWhatsapp: z
    .string()
    .trim()
    .regex(
      indonesianPhoneRegex,
      "Format nomor WhatsApp Indonesia tidak valid (contoh: 081234567890)"
    ),
  alamat: z.string().trim().min(10, "Alamat lengkap minimal 10 karakter").max(300),
  website: z.string().optional(), // Honeypot field
});

export type PpdbFormData = z.infer<typeof ppdbSchema>;

export interface PpdbRegistrationRecord {
  noRegistrasi: string;
  namaSiswa: string;
  asalTk: string;
  namaWali: string;
  noWhatsappNormalized: string;
  tahunAjaran: string;
  gelombang: string;
  statusBerkas: "Menunggu Verifikasi Berkas" | "Berkas Terverifikasi" | "Jadwal Observasi" | "Diterima";
  catatan: string;
  tanggalDaftar: string;
}

const seededRegistrations: PpdbRegistrationRecord[] = [
  {
    noRegistrasi: "PPDB-2027-001",
    namaSiswa: "Muhammad Rayyan Al-Fatih",
    asalTk: "RA Al-Ikhlas Batujajar",
    namaWali: "Bapak Ridwan / Ibu Sarah",
    noWhatsappNormalized: "081234567890",
    tahunAjaran: siteConfig.ppdb.tahunAjaran,
    gelombang: "Gelombang 1 (Early Bird)",
    statusBerkas: "Berkas Terverifikasi",
    catatan: "Jadwal observasi kesiapan belajar: Sabtu, pukul 09:00 WIB.",
    tanggalDaftar: "2026-12-05",
  },
  {
    noRegistrasi: "PPDB-2027-002",
    namaSiswa: "Aisyah Humaira Putri",
    asalTk: "TKIT Bintang Cendekia",
    namaWali: "Bapak Agus / Ibu Dina",
    noWhatsappNormalized: "081298765432",
    tahunAjaran: siteConfig.ppdb.tahunAjaran,
    gelombang: "Gelombang 1 (Early Bird)",
    statusBerkas: "Menunggu Verifikasi Berkas",
    catatan: "Silakan kirimkan foto Akta Kelahiran & KK ke WhatsApp panitia.",
    tanggalDaftar: "2026-12-10",
  },
];

// Global store in Node.js process for demo/runtime persistence
const globalStore = globalThis as typeof globalThis & {
  __ppdbRecords?: PpdbRegistrationRecord[];
  __rateLimits?: Map<string, number[]>;
};

function getRecords(): PpdbRegistrationRecord[] {
  if (!globalStore.__ppdbRecords) {
    globalStore.__ppdbRecords = [...seededRegistrations];
  }
  return globalStore.__ppdbRecords;
}

export function checkRateLimit(key: string, maxRequests = 5, windowMs = 60_000): boolean {
  if (!globalStore.__rateLimits) {
    globalStore.__rateLimits = new Map();
  }
  const now = Date.now();
  const timestamps = (globalStore.__rateLimits.get(key) || []).filter(
    (t) => now - t < windowMs
  );
  if (timestamps.length >= maxRequests) {
    globalStore.__rateLimits.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  globalStore.__rateLimits.set(key, timestamps);
  return true;
}

export function createRegistration(data: PpdbFormData): PpdbRegistrationRecord {
  const records = getRecords();
  const seq = String(records.length + 1).padStart(3, "0");
  const rand = Math.floor(100 + Math.random() * 900);
  const yearPrefix = siteConfig.ppdb.tahunAjaran.split("/")[0] || "2027";
  const record: PpdbRegistrationRecord = {
    noRegistrasi: `PPDB-${yearPrefix}-${seq}${rand}`.slice(0, 17),
    namaSiswa: sanitizeText(data.namaSiswa),
    asalTk: sanitizeText(data.asalTk),
    namaWali: `${sanitizeText(data.namaAyah)} / ${sanitizeText(data.namaIbu)}`,
    noWhatsappNormalized: normalizePhone(data.noWhatsapp),
    tahunAjaran: siteConfig.ppdb.tahunAjaran,
    gelombang: siteConfig.ppdb.gelombang[0]?.nama || "Gelombang 1",
    statusBerkas: "Menunggu Verifikasi Berkas",
    catatan:
      "Data pra-pendaftaran telah diterima. Silakan konfirmasi via WhatsApp ke panitia untuk verifikasi berkas.",
    tanggalDaftar: new Date().toISOString().slice(0, 10),
  };
  records.unshift(record);
  return record;
}

export function findRegistration(query: string): PpdbRegistrationRecord | null {
  const q = query.trim().toUpperCase();
  if (!q) return null;
  const qPhone = normalizePhone(query);
  const records = getRecords();
  return (
    records.find(
      (r) =>
        r.noRegistrasi.toUpperCase() === q ||
        (qPhone.length >= 10 && r.noWhatsappNormalized === qPhone)
    ) || null
  );
}
