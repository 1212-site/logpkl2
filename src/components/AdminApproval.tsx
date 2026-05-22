import { useState } from "react";
import { LogbookEntry, User } from "../types";
import { ArrowLeft, CheckCircle2, MessageSquare, AlertTriangle, Sparkles, Send, ShieldAlert, BadgeCheck } from "lucide-react";

interface AdminApprovalProps {
  student: User;
  logs: LogbookEntry[];
  onBack: () => void;
  onApproveLog: (logId: string, reviewerNotes: string) => void;
}

export default function AdminApproval({
  student,
  logs,
  onBack,
  onApproveLog
}: AdminApprovalProps) {
  const [selectedNotes, setSelectedNotes] = useState<Record<string, string>>({});
  const [successToast, setSuccessToast] = useState("");

  const studentLogs = logs.filter((l) => l.studentId === student.id);
  const pendingLogs = studentLogs.filter((l) => l.status === "submitted");
  const approvedLogs = studentLogs.filter((l) => l.status === "approved");

  const handleNotesChange = (logId: string, text: string) => {
    setSelectedNotes((prev) => ({ ...prev, [logId]: text }));
  };

  const handleApprove = (logId: string) => {
    const notes = selectedNotes[logId] || "Laporan sangat baik dan presisi. Pertahankan kinerjamu!";
    onApproveLog(logId, notes);
    setSuccessToast("Laporan berhasil disetujui (ACC) dan catatan terkirim ke siswa!");
    setTimeout(() => setSuccessToast(""), 3500);
  };

  return (
    <div className="bg-gray-50 text-gray-900 font-sans min-h-screen pb-32">
      {/* Target header */}
      <header className="sticky top-0 bg-white border-b border-gray-200 h-16 px-4 md:px-8 flex items-center gap-3 z-30">
        <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-md">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h2 className="text-sm font-bold text-gray-900">Persetujuan Jurnal Siswa</h2>
          <p className="text-[10px] text-gray-500 font-semibold uppercase">{student.name} &bull; {student.division}</p>
        </div>
      </header>

      {/* Main content container */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-left">
        {/* Profile Card Header */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row gap-6 items-center">
          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 overflow-hidden flex items-center justify-center font-bold text-xl border border-gray-100 shrink-0">
            {student.photoUrl ? (
              <img src={student.photoUrl} alt={student.name} className="w-full h-full object-cover" />
            ) : (
              student.initialLogo
            )}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-extrabold text-gray-900">{student.name}</h3>
            <p className="text-xs text-gray-500 mt-1">Siswa Magang SMK TI BAZMA &bull; {student.division}</p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-3">
              <span className="px-2.5 py-1 text-[10px] uppercase font-bold text-blue-700 bg-blue-50 border border-blue-100 rounded-full">
                Kehadiran: {student.attendanceRate}%
              </span>
              <span className="px-2.5 py-1 text-[10px] uppercase font-bold text-teal-700 bg-teal-50 border border-teal-100 rounded-full">
                Streak Harian: {student.streakDays} Hari
              </span>
            </div>
          </div>
        </section>

        {/* Success Toast */}
        {successToast && (
          <div className="bg-green-600 text-white p-4 rounded-xl shadow-lg font-bold text-xs flex items-center justify-between text-left animate-bounce">
            <span>🎉 {successToast}</span>
            <button onClick={() => setSuccessToast("")} className="text-white hover:text-green-100 font-bold">
              &times;
            </button>
          </div>
        )}

        {/* Logs comparison timeline */}
        <section className="space-y-6">
          <h3 className="text-base font-bold text-gray-900">Jurnal Menunggu Persetujuan ({pendingLogs.length})</h3>

          {pendingLogs.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-sm text-gray-500">
              Tidak ada jurnal yang memerlukan tindakan audit saat ini.
            </div>
          ) : (
            pendingLogs.map((log) => (
              <div key={log.id} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6 relative overflow-hidden">
                <div className="absolute right-0 top-0 bg-amber-50 text-amber-700 font-bold text-[10px] uppercase tracking-wider px-3 py-1 border-bl border-amber-200">
                  PENDING ACC
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-widest">{log.date}</span>
                  <h4 className="text-base font-extrabold text-gray-900 mt-1">{log.title}</h4>
                </div>

                {/* Side by side comparison (Image 6) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                  {/* Student Input */}
                  <div className="bg-gray-50 p-4 border border-gray-100 rounded-xl">
                    <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-wider mb-2">
                      🎒 Student's Input (Slang/Casual):
                    </span>
                    <p className="text-xs text-gray-600 italic leading-relaxed">
                      "{log.studentInput}"
                    </p>
                  </div>

                  {/* AI Formalized version */}
                  <div className="bg-blue-50/50 p-4 border border-blue-100/60 rounded-xl">
                    <span className="text-[9px] font-bold text-blue-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      AI Formalized Refinement:
                    </span>
                    <p className="text-xs text-blue-900 leading-relaxed font-medium">
                      {log.aiFormalized}
                    </p>
                  </div>
                </div>

                {/* Reviewer notes box */}
                <div className="space-y-2 pt-2">
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                    ✍️ Beri Catatan / Feedback Kinerja:
                  </label>
                  <textarea
                    rows={2}
                    className="w-full bg-white border border-gray-200 rounded-xl p-3 text-xs outline-none focus:ring-2 focus:ring-blue-500 transition-all font-sans"
                    placeholder="Contoh: Laporan sangat baik dan presisi. Pertahankan kinerjamu!"
                    value={selectedNotes[log.id] || ""}
                    onChange={(e) => handleNotesChange(log.id, e.target.value)}
                  />
                </div>

                {/* Action buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleApprove(log.id)}
                    className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2.5 px-6 rounded-xl flex items-center gap-1.5 transition-all shadow-xs active:scale-95"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    ACC Laporan Ini
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        {/* Approved logs summary section */}
        <section className="space-y-4">
          <h3 className="text-base font-bold text-gray-900">Jurnal Berhasil Disetujui ({approvedLogs.length})</h3>
          <div className="divide-y divide-gray-100 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
            {approvedLogs.length === 0 ? (
              <div className="p-6 text-center text-xs text-gray-400 font-semibold">
                Belum ada jurnal yang disetujui bulan ini.
              </div>
            ) : (
              approvedLogs.map((log) => (
                <div key={log.id} className="p-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 leading-tight">{log.title}</h4>
                    <p className="text-[11px] text-gray-400 mt-1">Disetujui tanggal: {log.date}</p>
                    {log.reviewerNotes && (
                      <p className="text-[11px] text-blue-800 bg-blue-50/50 rounded p-1.5 border border-blue-100/40 mt-2 font-mono">
                        Catatan: "{log.reviewerNotes}"
                      </p>
                    )}
                  </div>
                  <BadgeCheck className="w-5 h-5 text-green-600 shrink-0 ml-4" />
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
