import type { Metadata } from "next";
import { siteConfig } from "@/lib/cms";
import { WartaClient } from "./WartaClient";

export const metadata: Metadata = {
  title: "Warta & Prestasi",
  description: `Berita kegiatan terbaru, papan prestasi siswa, pengumuman PPDB, dan artikel parenting dari ${siteConfig.namaSekolah}.`,
};

export default function WartaPage() {
  return (
    <div className="flex flex-col flex-1 bg-[#FAFAF9] py-12 lg:py-16">
      <WartaClient />
    </div>
  );
}
