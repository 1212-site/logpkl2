import { useState, useRef } from "react";
import { LogbookEntry, User } from "../types";
import { STUDENT_AVATAR_ALEX, offlineTranslateIndonesian } from "../data";
import { Mic, ArrowLeft, Send, Sparkles, CheckCircle2, Edit2, AlertCircle, RefreshCw } from "lucide-react";

interface StudentDailyLogProps {
  user: User;
  onAddLog: (entry: Partial<LogbookEntry>) => void;
  onNavigateTo: (screen: string) => void;
}

export default function StudentDailyLog({
  user,
  onAddLog,
  onNavigateTo
}: StudentDailyLogProps) {
  const [messages, setMessages] = useState<
    Array<{
      sender: "ai" | "user" | "draft";
      text: string;
      time: string;
      draftDetails?: { title: string; category: string; description: string };
    }>
  >([
    {
      sender: "ai",
      text: `Halo ${user.name.split(" ")[0]}! Apa kegiatanmu hari ini di kantor? Aku siap bantuin catat logbook-nya.`,
      time: "16:45"
    }
  ]);

  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeDraft, setActiveDraft] = useState<{ title: string; category: string; description: string } | null>(null);

  // Quick Indonesian slang templates to test in 1-click
  const templates = [
    "Hari ini gue benerin PC HRD yang mati total. Ternyata PSU-nya kena lonjakan listrik semalem. Abis itu lanjut beresin kabel LAN di ruang server.",
    "Gue dapet tugas migrasi database postgresql untuk user profiles, terus nyoba optimasi query biar ga ngadat pas load traffic rame.",
    "Ikut rapat koordinasi bareng para mentor divisi IT, ngebincang progres pengerjaan deployment minggu depan.",
    "Bantu konfigurasi switch baru di lantai 2 sama setup hotspot buat ruang rapat eksekutif."
  ];

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const timeString = new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit"
    });

    // Add user message to chat feed
    setMessages((prev) => [...prev, { sender: "user", text, time: timeString }]);
    setInputText("");
    setIsLoading(true);

    try {
      // Call full-stack endpoint
      const response = await fetch("/api/gemini/formalize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slangText: text, studentDivision: user.division })
      });

      const data = await response.json();

      let title = "";
      let category = "";
      let description = "";

      if (data.fallback || !data.result) {
        // Fallback to our state-of-the-art offline translator
        const localResult = offlineTranslateIndonesian(text);
        title = localResult.title;
        category = localResult.category;
        description = localResult.description;
      } else {
        title = data.result.title;
        category = data.result.category;
        description = data.result.description;
      }

      setActiveDraft({ title, category, description });

      setMessages((prev) => [
        ...prev,
        {
          sender: "draft",
          text: "",
          time: timeString,
          draftDetails: { title, category, description }
        }
      ]);
    } catch (error) {
      console.warn("Failed sending server request, translating locally:", error);
      const localResult = offlineTranslateIndonesian(text);
      setActiveDraft(localResult);

      setMessages((prev) => [
        ...prev,
        {
          sender: "draft",
          text: "",
          time: timeString,
          draftDetails: localResult
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveDraft = () => {
    if (!activeDraft) return;

    // Create the new logbook item
    onAddLog({
      title: activeDraft.title,
      category: activeDraft.category as any,
      studentInput: messages[messages.length - 2]?.text || "Mencatat logbook harian.",
      aiFormalized: activeDraft.description,
      status: "submitted",
      images: []
    });

    onNavigateTo("dashboard");
  };

  const simulateVoiceRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    setIsRecording(true);
    // Auto fill a template from list to simulate speak text
    setTimeout(() => {
      const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
      setInputText(randomTemplate);
      setIsRecording(false);
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900 font-sans pb-40 flex flex-col justify-between max-w-2xl mx-auto shadow-sm border-x border-gray-100">
      {/* Header */}
      <header className="sticky top-0 bg-white border-b border-gray-200 h-16 px-4 flex items-center gap-3 z-30">
        <button onClick={() => onNavigateTo("dashboard")} className="p-1 hover:bg-gray-100 rounded-md">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse"></div>
          <h2 className="text-base font-bold text-blue-700">Logbook - AI Voice Chat</h2>
        </div>
      </header>

      {/* Quick Templates List */}
      <div className="bg-blue-50/50 p-3 border-b border-blue-100">
        <span className="text-[10px] font-bold text-blue-800 uppercase tracking-widest block mb-2">
          Pilih Cepat Curhat Demo (1-Klik):
        </span>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar scroll-smooth">
          {templates.map((tpl, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(tpl)}
              className="px-3 py-1.5 bg-white border border-blue-200 hover:border-blue-400 hover:bg-blue-50/60 rounded-lg text-xs text-blue-900 shrink-0 font-medium transition-all"
            >
              Curhat #{i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg, index) => {
          if (msg.sender === "ai") {
            return (
              <div key={index} className="flex items-start gap-3 max-w-[85%] animate-fade-in">
                <div className="w-9 h-9 rounded-lg bg-blue-700 flex items-center justify-center shrink-0 shadow-xs">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white border border-gray-200 p-4 rounded-2xl rounded-tl-none shadow-xs">
                  <p className="text-sm text-gray-800 leading-relaxed">{msg.text}</p>
                  <span className="text-[10px] text-gray-400 font-semibold mt-2 block">{msg.time}</span>
                </div>
              </div>
            );
          } else if (msg.sender === "user") {
            return (
              <div key={index} className="flex items-start gap-3 flex-row-reverse max-w-[85%] self-end ml-auto animate-fade-in">
                <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-gray-200 shadow-xs">
                  <img src={user.photoUrl || STUDENT_AVATAR_ALEX} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-none text-white shadow-xs">
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <span className="text-[10px] text-blue-200 font-semibold mt-2 block text-right">
                    {msg.time}
                  </span>
                </div>
              </div>
            );
          } else if (msg.sender === "draft" && msg.draftDetails) {
            return (
              <div key={index} className="flex items-start gap-3 max-w-[90%] animate-fade-in">
                <div className="w-9 h-9 rounded-lg bg-blue-700 flex items-center justify-center shrink-0 shadow-xs animate-pulse">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white border border-gray-200 p-5 rounded-2xl rounded-tl-none shadow-sm w-full space-y-4">
                  <div>
                    <span className="text-[9px] font-bold text-blue-700 uppercase tracking-widest block mb-1">
                      DRAFT LOGBOOK OTOMATIS
                    </span>
                    <h3 className="text-sm font-extrabold text-gray-900 leading-tight">
                      {msg.draftDetails.title}
                    </h3>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-gray-600">
                      <span className="font-semibold text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                        {msg.draftDetails.category}
                      </span>
                    </div>
                    <p className="text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100">
                      {msg.draftDetails.description}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-gray-100">
                    <button
                      onClick={handleSaveDraft}
                      className="flex-1 bg-blue-700 hover:bg-blue-800 text-white py-2 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-1 active:scale-95"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Lanjut catat
                    </button>
                    <button
                      onClick={() => setInputText(messages[messages.length - 2]?.text || "")}
                      className="flex-1 border border-gray-200 hover:border-blue-500 hover:text-blue-700 text-gray-600 py-2 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-1 active:scale-95"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      Ubah detil
                    </button>
                  </div>
                </div>
              </div>
            );
          }
          return null;
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-gray-500 text-xs font-semibold pl-12 animate-pulse">
            <RefreshCw className="w-4 h-4 animate-spin text-blue-700" />
            AI sedang memproses konversi formal...
          </div>
        )}
      </div>

      {/* Voice Control Footer Bar */}
      <div className="fixed bottom-20 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4 flex flex-col items-center gap-3 max-w-2xl mx-auto z-40">
        <div className="relative group cursor-pointer active:scale-95 transition-transform">
          <button
            onClick={simulateVoiceRecording}
            className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${
              isRecording ? "bg-red-500 ring-4 ring-red-100" : "bg-blue-700 hover:bg-blue-800"
            }`}
          >
            <Mic className="w-6 h-6" />
          </button>
        </div>
        <p className="text-[10px] font-bold text-gray-500 tracking-wider uppercase">
          {isRecording ? "Sedang mendengarkan ucapanmu..." : "Tahan / Ketuk untuk bicara"}
        </p>

        {/* TextInput Box fallback */}
        <div className="w-full flex gap-2 mt-1">
          <input
            type="text"
            className="grow bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            placeholder="Tulis kegiatanmu di sini..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage(inputText);
            }}
          />
          <button
            onClick={() => handleSendMessage(inputText)}
            className="w-10 h-10 bg-blue-700 hover:bg-blue-800 rounded-xl flex items-center justify-center text-white p-0 shrink-0 shadow-sm transition-all"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation dummy bar */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-white border-t border-gray-200 flex justify-around items-center h-20 px-6 pb-safe shadow-md">
        <button onClick={() => onNavigateTo("dashboard")} className="flex flex-col items-center justify-center text-gray-400 p-2">
          <span className="text-xl">📊</span>
          <span className="text-[10px] font-bold mt-1">Dashboard</span>
        </button>
        <button onClick={() => onNavigateTo("chat")} className="flex flex-col items-center justify-center text-blue-700 p-2">
          <span className="text-xl">🎙️</span>
          <span className="text-[10px] font-bold mt-1">Daily Log</span>
        </button>
        <button onClick={() => onNavigateTo("reports")} className="flex flex-col items-center justify-center text-gray-400 p-2">
          <span className="text-xl">📅</span>
          <span className="text-[10px] font-bold mt-1">Reports</span>
        </button>
      </nav>
    </div>
  );
}
