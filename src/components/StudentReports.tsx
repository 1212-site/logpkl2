import { useState } from "react";
import { User } from "../types";
import { Award, Copy, Check, Calendar, ChevronDown, ChevronLeft, ChevronRight, Gift, Circle, ChevronUp } from "lucide-react";

interface StudentReportsProps {
  user: User;
  onNavigateTo: (screen: string) => void;
}

export default function StudentReports({ user, onNavigateTo }: StudentReportsProps) {
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(true);

  const handleCopyCode = () => {
    navigator.clipboard.writeText("STREAK30");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-50 text-gray-900 font-sans min-h-screen pb-32">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 flex justify-between items-center h-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-blue-700">Logbook</h1>
        </div>
        <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
          <img src={user.photoUrl} alt={user.name} className="w-full h-full object-cover" />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column: Streaks and Calendar */}
          <div className="md:col-span-2 flex flex-col gap-6">
            {/* Monthly Streak Hero */}
            <section className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xs">
              <div className="flex flex-col gap-1 z-10 text-center sm:text-left">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Current Momentum</span>
                <h2 className="text-5xl font-black text-blue-700 leading-none">30/30</h2>
                <p className="text-sm font-semibold text-gray-500 mt-2">
                  Perfect attendance! You've logged in every day this month.
                </p>
              </div>

              {/* Progress Circle Visual */}
              <div className="relative w-36 h-36 flex items-center justify-center z-10 shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-gray-100" cx="72" cy="72" fill="transparent" r="56" stroke="currentColor" stroke-width="8"></circle>
                  <circle className="text-blue-700 transition-all duration-1000" cx="72" cy="72" fill="transparent" r="56" stroke="currentColor" stroke-dasharray="351.85" stroke-dashoffset="0" stroke-width="8"></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-blue-700">
                  <Award className="w-12 h-12" />
                </div>
              </div>

              <div className="absolute right-5 top-5 w-48 h-48 bg-blue-50/50 rounded-full blur-3xl -z-10"></div>
            </section>

            {/* Calendar Grid */}
            <section className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-bold text-gray-900">April 2024</h3>
                <div className="flex gap-4 text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-blue-700">
                    <span className="w-2.5 h-2.5 bg-blue-700 rounded-full"></span> Logged
                  </span>
                  <span className="flex items-center gap-1.5 font-bold text-gray-400">
                    <span className="w-2.5 h-2.5 bg-gray-200 rounded-full"></span> Missed
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {/* Day labels */}
                {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => (
                  <div key={d} className="text-center font-bold text-[9px] text-gray-400 pb-2">{d}</div>
                ))}

                {/* Padding cell (April 2024 starts on Tuesday) */}
                <div className="aspect-square bg-transparent"></div>

                {/* April Days (1 - 30, all logged) */}
                {Array.from({ length: 30 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square flex items-center justify-center rounded-lg bg-blue-700 text-white font-bold text-xs transition-transform hover:scale-105 cursor-default relative shadow-xs"
                  >
                    {i + 1}
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-sky-200 border border-white rounded-full"></div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Rewards & Past performance */}
          <div className="flex flex-col gap-6">
            {/* Reward Card */}
            <section className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-700 rounded-xl flex items-center justify-center text-white">
                  <Gift className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-blue-900 leading-tight">Monthly Reward</h4>
                  <p className="text-[10px] uppercase font-bold text-blue-500 tracking-wider">April Achievement</p>
                </div>
              </div>

              <p className="text-xs text-blue-800 leading-relaxed font-medium">
                Kamu berhak klaim voucher! As a top-performing intern, we've unlocked a professional development voucher for you.
              </p>

              <div className="bg-white border border-blue-100 rounded-xl p-3 flex items-center justify-between">
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Voucher Code</span>
                  <span className="text-sm font-extrabold tracking-widest text-blue-700">STREAK30</span>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="text-blue-700 font-bold text-xs hover:text-blue-800 flex items-center gap-1 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors border border-blue-100/50"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <button className="w-full bg-blue-700 text-white font-bold text-xs py-3 rounded-xl hover:bg-blue-800 transition-colors shadow-xs active:scale-95 flex items-center justify-center gap-2">
                Claim Voucher
              </button>
            </section>

            {/* Past Performance timeline */}
            <section className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs text-left">
              <h3 className="text-base font-bold text-gray-900 mb-6">Past Performance</h3>

              <div className="relative border-l border-gray-200 ml-2 pl-6 space-y-6">
                {/* Timeline Item 1 */}
                <div className="relative">
                  <div className="absolute w-3.5 h-3.5 bg-blue-700 rounded-full -left-7.75 top-1 border-2 border-white shadow-xs"></div>
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-gray-900">March 2024</span>
                    <span className="text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full text-[10px]">28/31</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-gray-100 rounded-full">
                    <div className="h-full bg-blue-700 rounded-full" style={{ width: "90%" }}></div>
                  </div>
                </div>

                {/* Timeline Item 2 */}
                <div className="relative">
                  <div className="absolute w-3.5 h-3.5 bg-blue-700 rounded-full -left-7.75 top-1 border-2 border-white shadow-xs"></div>
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-gray-900">Feb 2024</span>
                    <span className="text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full text-[10px]">29/29</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-gray-100 rounded-full">
                    <div className="h-full bg-blue-700 rounded-full" style={{ width: "100%" }}></div>
                  </div>
                </div>

                {/* Timeline Item 3 */}
                <div className="relative">
                  <div className="absolute w-3.5 h-3.5 bg-gray-400 rounded-full -left-7.75 top-1 border-2 border-white shadow-xs"></div>
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-gray-500">Jan 2024</span>
                    <span className="text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full text-[10px]">15/31</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-gray-100 rounded-full">
                    <div className="h-full bg-gray-400 rounded-full" style={{ width: "48%" }}></div>
                  </div>
                </div>

                {/* Collapsed link older */}
                <div className="relative pt-2">
                  <button className="text-blue-700 hover:text-blue-800 text-xs font-bold flex items-center gap-1 hover:underline">
                    View Aug 2023 - Dec 2023
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Motivational Floating Banner */}
      {showToast && (
        <div className="fixed bottom-24 right-5 bg-gray-950 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 z-40 max-w-sm animate-fade-in-up border border-gray-800">
          <span>🔥</span>
          <span className="text-xs font-medium">You're on fire! Keep that streak alive.</span>
          <button onClick={() => setShowToast(false)} className="ml-auto text-gray-500 hover:text-white p-0">
            &times;
          </button>
        </div>
      )}

      {/* Navigation bottom bar */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-white border-t border-gray-200 flex justify-around items-center h-20 px-6 pb-safe shadow-md">
        <button onClick={() => onNavigateTo("dashboard")} className="flex flex-col items-center justify-center text-gray-400 p-2">
          <span className="text-xl">📊</span>
          <span className="text-[10px] font-bold mt-1">Dashboard</span>
        </button>
        <button onClick={() => onNavigateTo("chat")} className="flex flex-col items-center justify-center text-gray-400 hover:text-blue-700 p-2">
          <span className="text-xl">🎙️</span>
          <span className="text-[10px] font-bold mt-1">Daily Log</span>
        </button>
        <button onClick={() => onNavigateTo("reports")} className="flex flex-col items-center justify-center text-blue-700 p-2">
          <span className="text-xl">📅</span>
          <span className="text-[10px] font-bold mt-1">Reports</span>
        </button>
      </nav>
    </div>
  );
}
