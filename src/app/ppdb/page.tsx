import type { Metadata } from "next";
import { siteConfig } from "@/lib/cms";
import { PpdbClient } from "./PpdbClient";

export const metadata: Metadata = {
  title: `PPDB T.A. ${siteConfig.ppdb.tahunAjaran}`,
  description: `Informasi alur pendaftaran, jadwal gelombang, rincian biaya transparan, cek status, dan formulir pra-pendaftaran online PPDB ${siteConfig.namaSekolah} Tahun Ajaran ${siteConfig.ppdb.tahunAjaran}.`,
};

export default function PpdbPage() {
  return (
    <div className="flex flex-col flex-1 bg-[#FAFAF9]">
      <PpdbClient />
    </div>
  );
}
