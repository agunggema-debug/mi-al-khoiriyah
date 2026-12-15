import type { Metadata } from "next";
import { siteConfig } from "@/lib/cms";
import { KontakClient } from "./KontakClient";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description: `Alamat lengkap, peta Google Maps, jam pelayanan tata usaha, formulir pesan, dan jadwal School Tour ${siteConfig.namaSekolah}.`,
};

export default function KontakPage() {
  return (
    <div className="flex flex-col flex-1 bg-[#FAFAF9]">
      <KontakClient />
    </div>
  );
}
