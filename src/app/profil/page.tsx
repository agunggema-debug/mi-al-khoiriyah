import Link from "next/link";
import { School, Users, Building2, GraduationCap, ShieldCheck } from "lucide-react";

const profilSections = [
  {
    title: "Sejarah Singkat",
    icon: Building2,
    content: "MI Al-Khoriyah BANI YUSUF berdiri dengan visi untuk menciptakan generasi muda yang beriman, berakhlak mulia, dan unggul akademik. Sejak berdiri, madrasah kami terus berkomitmen menyediakan pendidikan dasar yang berkualitas dengan landasan keagamaan yang kuat.",
  },
  {
    title: "Visi & Misi",
    icon: ShieldCheck,
    content: "<strong>Visi:</strong> Terwujudnya madrasah unggul dalam membangun generasi Qur'ani, berakhlak mulia, dan berprestasi.<br/><strong>Misi:</strong> Menyelenggarakan pembelajaran yang berkualitas dengan kurikulum Kemenag dan Kurikulum Merdeka, pembiasaan adab dan ibadah harian, serta kemitraan aktif dengan orang tua.",
  },
];

const guruData = [
  { name: "Ustadzah Aisyah, S.Pd", jabatan: "Kepala Madrasah", mapel: "Pendidikan Agama Islam" },
  { name: "Bapak Rudi Hartono, S.Pd", jabatan: "Waka Kurikulum", mapel: "Matematika" },
  { name: "Ustadzah Siti Rahayu, S.Pd", jabatan: "Guru Kelas 1", mapel: "Bahasa Indonesia" },
  { name: "Bapak Ahmad Fuadi, S.Pd.I", jabatan: "Guru Kelas 2", mapel: "Al-Qur'an Hadits" },
  { name: "Ustadzah Fatimah Zahra, S.Pd", jabatan: "Guru Kelas 3", mapel: "IPA" },
];

export default function ProfilPage() {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-8 lg:items-start">
            <div className="lg:w-1/3 space-y-6">
              <div className="flex items-center gap-3">
                <School className="w-8 h-8 text-emerald-600" />
                <h1 className="text-3xl font-bold text-emerald-900">Profil Madrasah</h1>
              </div>
              <p className="text-emerald-700 leading-relaxed">
                Mengenal lebih dekat tentang MI Al-Khoriyah BANI YUSUF, riwayat
                berdirinya, visi misi, dan komitmen kami dalam pendidikan.
              </p>
              <div className="space-y-4">
                {profilSections.map((section) => (
                  <div key={section.title} className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                    <div className="flex items-center gap-2 mb-2">
                      <section.icon className="w-5 h-5 text-emerald-600" />
                      <h3 className="font-bold text-emerald-800">{section.title}</h3>
                    </div>
                    <p className="text-sm text-emerald-700" dangerouslySetInnerHTML={{ __html: section.content }} />
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-2/3">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="p-6 rounded-2xl border border-emerald-100 bg-white shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-6 h-6 text-emerald-600" />
                    <span className="text-xl font-bold text-emerald-900">500+</span>
                  </div>
                  <p className="text-sm text-emerald-700">Siswa Aktif</p>
                </div>
                <div className="p-6 rounded-2xl border border-emerald-100 bg-white shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="w-6 h-6 text-amber-600" />
                    <span className="text-xl font-bold text-emerald-900">45+</span>
                  </div>
                  <p className="text-sm text-emerald-700">Pendidik & Staf</p>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-100 bg-white shadow-sm overflow-hidden">
                <div className="p-6 border-b border-emerald-50">
                  <h2 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-emerald-600" />
                    Data Guru & Staf
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-emerald-100">
                        <th className="px-6 py-3 text-sm font-semibold text-emerald-700">Nama</th>
                        <th className="px-6 py-3 text-sm font-semibold text-emerald-700">Jabatan</th>
                        <th className="px-6 py-3 text-sm font-semibold text-emerald-700">Mata Pelajaran</th>
                      </tr>
                    </thead>
                    <tbody>
                      {guruData.map((guru, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-emerald-50/50" : "bg-white"}>
                          <td className="px-6 py-4 text-sm text-emerald-900">{guru.name}</td>
                          <td className="px-6 py-4 text-sm text-emerald-700">{guru.jabatan}</td>
                          <td className="px-6 py-4 text-sm text-emerald-700">{guru.mapel}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}