import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const programData = [
  {
    id: "tahfidz",
    title: "Program Tahfidz & Keagamaan",
    desc: "Program hafalan Al-Qur'an dan pendidikan keagamaan yang terstruktur dari kelas 1 hingga 6.",
    capaian: "Menguasai 30 juz Al-Qur'an saat lulus",
    metode: "Tilawati, Ummi, dan Wahiyah",
    warna: "bg-emerald-500",
  },
  {
    id: "akademik",
    title: "Akademik & Dwi-Bahasa",
    desc: "Kurikulum Kemenang dan Kurikulum Merdeka dengan penekanan bahasa Arab dan Inggris.",
    capaian: "Lulusan siap menghadapi SMP unggulan",
    metode: "Pembelajaran Aktif, Inquiry-Based Learning",
    warna: "bg-amber-500",
  },
  {
    id: "karakter",
    title: "Pembiasaan Karakter & Adab",
    desc: "Program pembiasaan akhlakul karimah, adab berinteraksi, dan tanggung jawab sosial.",
    capaian: "Siswa berakhlaq mulia dan terdisciplin",
    metode: "Contoh, Biasa, dan Kontrol",
    warna: "bg-emerald-600",
  },
  {
    id: "ekskul",
    title: "Ekstrakurikuler Bakat & Minat",
    desc: "Pramuka, Paskibraka, KIR, olahraga, musik, dan kegiatan kreatif lainnya.",
    capaian: "Membakatkan bakat dan minat siswa",
    metode: "Pelatihan Rutin dan Kompetisi",
    warna: "bg-amber-600",
  },
];

export default function ProgramPage() {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-emerald-900 mb-4">Program & Kurikulum</h1>
            <p className="text-emerald-700 max-w-2xl mx-auto">
              Kurikulum terintegrasi antara Pendidikan Agama dan Pendidikan
              Umum dengan program unggulan yang mengasah bakat dan minat siswa.
            </p>
          </div>

          <Tabs defaultValue="tahfidz" className="w-full max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-8 border-b border-emerald-200">
              {programData.map((p) => (
                <TabsTrigger key={p.id} value={p.id} className="text-emerald-700 font-medium py-4">
                  {p.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {programData.map((p) => (
              <TabsContent key={p.id} value={p.id} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-emerald-900 mb-2">{p.title}</h2>
                    <p className="text-emerald-700 leading-relaxed mb-4">{p.desc}</p>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg ${p.warna} flex items-center justify-center text-white flex-shrink-0 mt-0.5`}>
                          <span className="text-xs">⋆</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-emerald-900">Target Capaian</p>
                          <p className="text-sm text-emerald-700">{p.capaian}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg ${p.warna} flex items-center justify-center text-white flex-shrink-0 mt-0.5`}>
                          <span className="text-xs">⋆</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-emerald-900">Metode Pembelajaran</p>
                          <p className="text-sm text-emerald-700">{p.metode}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-full h-64 rounded-2xl border-2 border-dashed border-emerald-200 flex items-center justify-center text-emerald-300">
                      Foto Kegiatan
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </div>
  );
}