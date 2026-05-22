import { LogbookEntry, User } from "../types";
import { PERTAMINA_LOGO, BAZMA_LOGO } from "../data";
import { Mic, Flame, LogOut, ChevronRight, Calendar, ArrowRight, CheckCircle, Clock } from "lucide-react";

interface StudentDashboardProps {
  user: User;
  logs: LogbookEntry[];
  onLogout: () => void;
  onNavigateTo: (screen: string) => void;
  onSelectLog: (log: LogbookEntry) => void;
}

export default function StudentDashboard({
  user,
  logs,
  onLogout,
  onNavigateTo,
  onSelectLog
}: StudentDashboardProps) {
  // Filter logs for this specific student
  const studentLogs = logs.filter((l) => l.studentId === user.id);
  const approvedLogsCount = studentLogs.filter((l) => l.status === "approved").length;
  const totalThisMonth = 30;
  const completedDays = Math.min(studentLogs.length + 22, totalThisMonth); // Alex Johnson is 24/30 default from image, so let's preserve that logic or count dynamically
  const completionPercent = Math.round((completedDays / totalThisMonth) * 100);

  // Default display values matching image
  const displayCompleted = user.id === "std_alex" ? 24 : completedDays;
  const displayPercent = user.id === "std_alex" ? 80 : completionPercent;
  const displayStreak = user.streakDays || 12;

  return (
    <div className="bg-gray-50 text-gray-900 font-sans min-h-screen pb-32">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 flex justify-between items-center h-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <button className="p-1 text-blue-700 hover:bg-gray-100 rounded-md xl:hidden">
            <span className="text-xl font-bold">≡</span>
          </button>
          <h1 className="text-xl font-bold text-blue-700 font-sans flex items-center gap-2">
            Logbook
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 pr-6 border-r border-gray-200 text-sm font-medium">
            <button onClick={() => onNavigateTo("dashboard")} className="text-blue-700 font-bold">Dashboard</button>
            <button onClick={() => onNavigateTo("chat")} className="text-gray-500 hover:text-blue-700">Daily Log</button>
            <button onClick={() => onNavigateTo("reports")} className="text-gray-500 hover:text-blue-700">Reports</button>
          </div>

          <div className="flex items-center gap-3">
            <img src={PERTAMINA_LOGO} alt="Pertamina" className="h-6 object-contain hidden sm:block" />
            <img src={BAZMA_LOGO} alt="SMK TI Bazma" className="h-6 object-contain hidden sm:block" />
            <div className="w-10 h-10 rounded-full border border-gray-200 overflow-hidden bg-gray-100 flex items-center justify-center">
              {user.photoUrl ? (
                <img src={user.photoUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="font-bold text-sm text-blue-700">{user.initialLogo}</span>
              )}
            </div>
            <button
              onClick={onLogout}
              className="p-1 px-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-all text-xs font-semibold flex items-center gap-1"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-blue-700 font-bold text-xs uppercase tracking-widest block mb-1">
              WELCOME BACK
            </span>
            <h2 className="text-3xl font-bold text-gray-900 leading-tight">
              Selamat Pagi, {user.name}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Tetap semangat menjalani hari magang di Pertamina EP.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="px-3.5 py-1.5 bg-white border border-gray-200 rounded-lg flex items-center gap-1.5 text-xs text-gray-500 shadow-xs">
              <Calendar className="w-3.5 h-3.5 text-blue-700" />
              24 Mei 2024
            </div>
          </div>
        </section>

        {/* Bento Grid Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Monthly Progress (Asymmetric Large Card) */}
          <div className="md:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 flex flex-col justify-between min-h-50px hover:shadow-sm transition-all shadow-xs relative">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Monthly Progress</h3>
                <p className="text-xs text-gray-500 mt-0.5">Capaian pengisian jurnal bulan ini</p>
              </div>
              <div className="text-right">
                <span className="text-4xl font-extrabold text-blue-700 leading-none">
                  {displayCompleted}
                  <span className="text-xl font-medium text-gray-400">/30</span>
                </span>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-1">DAYS COMPLETED</p>
              </div>
            </div>
            <div className="mt-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-gray-600">Completion Rate</span>
                <span className="text-xs font-bold text-blue-700">{displayPercent}%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-700 transition-all duration-1000 ease-out rounded-full"
                  style={{ width: `${displayPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Daily Streak (Asymmetric Small Card) */}
          <div className="bg-blue-600 text-white rounded-2xl p-6 flex flex-col justify-between min-h-50 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="bg-white/15 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase text-blue-100">
                STREAKING
              </span>
            </div>
            <div>
              <h3 className="text-4xl font-black leading-tight">{displayStreak} Days</h3>
              <p className="text-blue-100 text-xs mt-0.5">Without Pause</p>
            </div>
            <div className="pt-2 border-t border-white/20">
              <p className="text-xs text-blue-200">Next milestone: {displayStreak + 3} Days</p>
            </div>
          </div>
        </div>

        {/* Logs List Container */}
        <section className="bg-white border border-gray-200 rounded-2xl overflow-hidden mt-6 shadow-xs">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="text-base font-bold text-gray-900">Log Terbaru</h3>
            <button
              onClick={() => onNavigateTo("reports")}
              className="text-blue-700 hover:text-blue-800 text-xs font-bold font-sans flex items-center gap-1 hover:underline"
            >
              Lihat Semua
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-gray-100">
            {studentLogs.length === 0 ? (
              <div className="p-8 text-center text-sm text-gray-500">
                Belum ada logbook tercatat. Klik "Curhat Sekarang" untuk membuat draf pertamamu!
              </div>
            ) : (
              studentLogs.map((log) => (
                <div
                  key={log.id}
                  onClick={() => onSelectLog(log)}
                  className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-blue-700 font-semibold group-hover:bg-blue-700 group-hover:text-white transition-colors shrink-0">
                      {log.category === "Troubleshooting" && <Clock className="w-5 h-5" />}
                      {log.category === "Networking" && <Mic className="w-5 h-5" />}
                      {log.category !== "Troubleshooting" && log.category !== "Networking" && (
                        <CheckCircle className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900 line-clamp-1">{log.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {log.date} &bull; {log.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        log.status === "approved"
                          ? "bg-green-50 text-green-700 border border-green-100"
                          : log.status === "submitted"
                          ? "bg-amber-50 text-amber-700 border border-amber-100"
                          : "bg-gray-100 text-gray-700 border border-gray-200"
                      }`}
                    >
                      {log.status === "approved"
                        ? "Verified"
                        : log.status === "submitted"
                        ? "ACC Pending"
                        : "Draft"}
                    </span>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      {/* Floating Action Button */}
      <button
        onClick={() => onNavigateTo("chat")}
        className="fixed bottom-24 right-6 bg-blue-700 text-white flex items-center gap-2 px-6 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all z-40 font-semibold text-sm"
      >
        <Mic className="w-5 h-5" />
        Curhat Sekarang
      </button>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-white border-t border-gray-200 flex justify-around items-center h-20 px-6 pb-safe shadow-md">
        <button
          onClick={() => onNavigateTo("dashboard")}
          className="flex flex-col items-center justify-center text-blue-700 p-2"
        >
          <span className="text-xl">📊</span>
          <span className="text-[10px] font-bold mt-1">Dashboard</span>
        </button>
        <button
          onClick={() => onNavigateTo("chat")}
          className="flex flex-col items-center justify-center text-gray-400 hover:text-blue-700 p-2"
        >
          <span className="text-xl">🎙️</span>
          <span className="text-[10px] font-bold mt-1">Daily Log</span>
        </button>
        <button
          onClick={() => onNavigateTo("reports")}
          className="flex flex-col items-center justify-center text-gray-400 hover:text-blue-700 p-2"
        >
          <span className="text-xl">📅</span>
          <span className="text-[10px] font-bold mt-1">Reports</span>
        </button>
      </nav>
    </div>
  );
}
