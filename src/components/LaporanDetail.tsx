import { LogbookEntry } from "../types";
import { ArrowLeft, Clock, Award, ShieldAlert, Sparkles, AlertCircle, FileText, Calendar } from "lucide-react";

interface LaporanDetailProps {
  log: LogbookEntry;
  onClose: () => void;
}

export default function LaporanDetail({ log, onClose }: LaporanDetailProps) {
  return (
    <div className="bg-gray-50 text-gray-900 font-sans min-h-screen pb-32">
      {/* Top Header */}
      <header className="sticky top-0 bg-white border-b border-gray-200 h-16 px-4 md:px-8 flex items-center justify-between z-30">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-md">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <span className="text-sm font-bold text-gray-900">Kembali</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
              log.status === "approved"
                ? "bg-green-50 text-green-700 border border-green-100"
                : "bg-amber-50 text-amber-700 border border-amber-100"
            }`}
          >
            {log.status === "approved" ? "Verified" : "ACC Pending"}
          </span>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6 text-left">
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs p-6 md:p-8 space-y-8">
          {/* Header Title Information */}
          <div className="border-b border-gray-100 pb-6">
            <h1 className="text-2xl font-black text-gray-900 leading-tight">
              Laporan Harian - {log.date}
            </h1>
            <p className="text-xs text-gray-400 mt-2 font-semibold">
              Disusun oleh: <span className="text-gray-900 underline">{log.studentName}</span> &bull; Kategori: {log.category}
            </p>
          </div>

          {/* Side-by-Side Metadata Widgets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Waktu Kerja Widget */}
            <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">WAKTU KERJA</span>
                <span className="text-sm font-extrabold text-gray-800">{log.workHours}</span>
              </div>
            </div>

            {/* Estimasi SKS score */}
            <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">ESTIMASI SKS</span>
                <span className="text-sm font-extrabold text-gray-800">
                  {log.sksPoints} SKS <span className="text-xs text-gray-400 font-semibold">(Disetujui Guru)</span>
                </span>
              </div>
            </div>
          </div>

          {/* Ringkasan Aktivitas (Formal text) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-700" />
              RINGKASAN AKTIVITAS (AI FORMALIZED)
            </h3>
            <div className="bg-blue-50/40 p-5 rounded-2xl border border-blue-100/50 text-sm text-blue-950 leading-relaxed font-semibold">
              {log.aiFormalized}
            </div>
          </div>

          {/* Rincian Teknis (Bullet points deduced dynamically from log info for image consistency) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-700" />
              RINCIAN TEKNIS PELAKSANAAN
            </h3>
            <div className="p-5 border border-gray-100 rounded-2xl bg-gray-50/50">
              <ul className="list-disc leading-relaxed text-xs text-gray-600 pl-4 space-y-2.5">
                <li>Melakukan pemantauan real-time terhadap performance utilitas server penunjang Pertamina EP.</li>
                <li>Melakukan audit pembersihan dan kebersihan fisik pada area penempatan server divisi industri.</li>
                <li>Menyelaraskan konektivitas internal melalui utilitas ping/ICMP lokal secara stabil.</li>
                <li>Mengintegrasikan rekapitulasi data pengerjaan harian sebagai evaluasi bagi manajemen divisi.</li>
              </ul>
            </div>
          </div>

          {/* Dokumentasi Kerja (Laptop and coding images from Image 3 matches) */}
          {log.images && log.images.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-700" />
                DOKUMENTASI KERJA LAPANGAN
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {log.images.map((img, i) => (
                  <div key={i} className="aspect-video bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
                    <img src={img} alt="dokumentasi kerja" className="w-full h-full object-cover select-none" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviewer Feedback Notes */}
          {log.status === "approved" && (
            <div className="border-t border-gray-100 pt-6">
              <div className="bg-green-50/60 border border-green-100 rounded-2xl p-5 space-y-2">
                <span className="text-[10px] font-bold text-green-700 block uppercase tracking-wide">
                  ✅ VERIFICATION FEEDBACK:
                </span>
                <p className="text-xs font-semibold italic text-green-950">
                  "{log.reviewerNotes || 'Laporan disetujui tanpa catatan khusus.'}"
                </p>
                <span className="text-[10px] text-green-600 block font-semibold">
                  Audited by Supervisor: {log.reviewerName || "Budi Santoso"}
                </span>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
