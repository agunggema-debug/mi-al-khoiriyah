import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  createRegistration,
  findRegistration,
  ppdbSchema,
} from "@/lib/ppdb-store";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") || "";
  if (!q.trim()) {
    return NextResponse.json(
      { error: "Masukkan nomor registrasi atau nomor WhatsApp." },
      { status: 400 }
    );
  }

  const record = findRegistration(q);
  if (!record) {
    return NextResponse.json(
      {
        found: false,
        message:
          "Data pendaftaran tidak ditemukan. Pastikan nomor registrasi (contoh: PPDB-2027-001) atau nomor WhatsApp sesuai.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ found: true, data: record });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`ppdb:${ip}`, 5, 60_000)) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak percobaan pendaftaran. Silakan tunggu satu menit lalu coba lagi.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const parsed = ppdbSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validasi formulir gagal.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot anti-spam check
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Permintaan ditolak oleh proteksi spam." },
      { status: 400 }
    );
  }

  const record = createRegistration(parsed.data);
  return NextResponse.json({ success: true, data: record }, { status: 201 });
}
