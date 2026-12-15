import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, indonesianPhoneRegex, sanitizeText } from "@/lib/ppdb-store";

const kontakSchema = z.object({
  nama: z.string().trim().min(2, "Nama minimal 2 karakter").max(100),
  email: z.string().trim().email("Format email tidak valid"),
  noWhatsapp: z
    .string()
    .trim()
    .regex(indonesianPhoneRegex, "Nomor WhatsApp Indonesia tidak valid"),
  subjek: z.string().trim().min(2, "Subjek minimal 2 karakter").max(120),
  pesan: z.string().trim().min(10, "Pesan minimal 10 karakter").max(1000),
  website: z.string().optional(), // Honeypot
});

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`kontak:${ip}`, 5, 60_000)) {
    return NextResponse.json(
      { error: "Terlalu banyak pengiriman pesan. Silakan coba lagi sebentar." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const parsed = kontakSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Mohon periksa kembali isian formulir Anda." },
      { status: 400 }
    );
  }

  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ error: "Spam terdeteksi." }, { status: 400 });
  }

  const cleaned = {
    nama: sanitizeText(parsed.data.nama),
    email: parsed.data.email.trim(),
    noWhatsapp: parsed.data.noWhatsapp.trim(),
    subjek: sanitizeText(parsed.data.subjek),
    pesan: sanitizeText(parsed.data.pesan),
    receivedAt: new Date().toISOString(),
  };

  return NextResponse.json({ success: true, data: cleaned }, { status: 201 });
}
