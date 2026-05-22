import { PERTAMINA_LOGO, BAZMA_LOGO } from "../data";
import { Mic, ArrowRight, Sparkles, CheckCircle, ShieldCheck, Award, Smile } from "lucide-react";
import { useState, useEffect } from "react";

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const [waveHeights, setWaveHeights] = useState<number[]>([]);

  useEffect(() => {
    // Generate simulated audio wave heights
    const interval = setInterval(() => {
      const heights = Array.from({ length: 24 }, () => Math.floor(Math.random() * 40) + 10);
      setWaveHeights(heights);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const barColors = ["#0067b2", "#e21f26", "#8db92e"];

  return (
    <div className="min-h-screen bg-[#f9f9fc] text-[#191c1e] font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-200 h-16 px-4 md:px-12 flex justify-between items-center max-w-7xl mx-auto shadow-sm">
        <div className="flex items-center gap-3">
          <img src={PERTAMINA_LOGO} alt="Pertamina" className="h-8 object-contain" />
          <div className="h-6 w-px bg-gray-300"></div>
          <img src={BAZMA_LOGO} alt="SMK TI Bazma" className="h-8 object-contain" />
          <h1 className="font-bold text-lg text-blue-700 ml-2 hidden sm:block">Pertamina Logbook</h1>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onStart}
            className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs py-2 px-5 rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-blue-500 active:scale-95"
          >
            Masuk ke Aplikasi
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 md:px-12 pt-12 pb-24 space-y-20">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold w-fit border border-blue-100">
              <Sparkles className="w-3.5 h-3.5 text-blue-700" />
              AI-Powered Journaling for SMK TI Bazma
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Ubah Curhat Jadi <span className="text-blue-700">Laporan Formal.</span>
            </h1>
            
            <p className="text-base text-gray-600 max-w-lg leading-relaxed">
              Tak perlu pusing dengan bahasa korporat. Bicara saja, AI kami akan menyusun logbook profesional untuk magang di Pertamina dan dapatkan reward voucher bulanan.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={onStart}
                className="bg-blue-700 text-white hover:bg-blue-800 px-8 py-3 rounded-lg font-semibold text-sm flex items-center gap-2 shadow-md transition-all active:scale-95"
              >
                Mulai Sekarang
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#fitur"
                className="bg-white border border-gray-200 hover:border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold text-sm shadow-sm transition-colors flex items-center justify-center"
              >
                Pelajari Fitur
              </a>
            </div>
          </div>

          {/* Hero Illustration (Mic wave simulation) */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-center items-center p-8 min-h-[360px] relative">
            <div className="absolute inset-0 bg-radial-gradient from-blue-50/20 to-transparent"></div>
            
            <div className="flex flex-col items-center gap-8 relative z-10 w-full">
              {/* Animated Sound Wave */}
              <div className="flex items-end justify-center gap-1.5 h-20 w-full max-w-xs">
                {waveHeights.map((h, i) => (
                  <div
                    key={i}
                    style={{
                      height: `${h}px`,
                      backgroundColor: barColors[i % 3],
                    }}
                    className="w-1.5 rounded-full transition-all duration-150"
                  ></div>
                ))}
              </div>

              {/* Speech bubble overlay */}
              <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl w-full max-w-sm shadow-sm space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold text-gray-500">Sedang Merekam...</span>
                </div>
                <p className="text-sm font-medium italic text-gray-600 block">
                  "Tadi pagi bantu monitoring server di IT Pertamina, sempat ada kendala koneksi tapi berhasil dihandle..."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Section */}
        <section id="fitur" className="space-y-6 pt-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
              Fitur Unggul untuk Magang &amp; Supervisor
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Mendukung ekosistem industri yang lebih efisien.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1: NLP AI conversion */}
            <div className="md:col-span-2 bg-white border border-gray-200 rounded-xl p-6 flex flex-col justify-between overflow-hidden relative min-h-[220px]">
              <div className="z-10 space-y-3">
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-700">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Natural Language Processing</h3>
                <p className="text-sm text-gray-600 max-w-md leading-relaxed">
                  Input suara atau teks santai diubah menjadi laporan teknis formal yang sesuai standar industri Pertamina secara otomatis menggunakan kecerdasan buatan.
                </p>
              </div>
              <Sparkles className="absolute -right-12 -bottom-12 w-48 h-48 text-blue-500/5 rotate-12" />
            </div>

            {/* Feature 2: Admin approval real-time */}
            <div className="bg-blue-600 text-white rounded-xl p-6 flex flex-col justify-between min-h-[220px]">
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-100 block">Dashboard Admin</span>
                <h3 className="text-lg font-bold leading-tight">Persetujuan &amp; Review Real-time</h3>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Fitur khusus supervisor Pertamina untuk meninjau kelaikan, memberi feedback catatan, dan menyepakati (ACC) logbook intern secara praktis.
                </p>
              </div>
            </div>

            {/* Feature 3: Rewards/Vouchers */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col justify-between min-h-[220px] relative overflow-hidden">
              <div className="absolute inset-x-0 bottom-0 top-0 bg-green-500/5 -z-0"></div>
              <div className="z-10 space-y-3">
                <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Reward Voucher</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Selesaikan logbook tepat waktu dan pertahankan streak pengerjaan Anda untuk memenangkan voucher hiburan &amp; kopi pilihan setiap bulannya.
                </p>
              </div>
            </div>

            {/* Feature 4: School integration */}
            <div className="md:col-span-2 bg-white border border-gray-200 rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-center min-h-[220px]">
              <div className="bg-gray-50 rounded-xl p-4 shrink-0 border border-gray-100">
                <img src={BAZMA_LOGO} alt="SMK TI Bazma" className="w-20 object-contain" />
              </div>
              <div className="space-y-3 text-center sm:text-left">
                <h3 className="text-lg font-bold text-gray-900">Integrasi SMK TI Bazma</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Pelaporan kegiatan harian terintegrasi langsung dengan database guru pembimbing sekolah untuk memfasilitasi penilaian akhir magang industri secara otomatis dan transparan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner Section */}
        <section className="bg-blue-700 text-white rounded-2xl p-8 md:p-12 text-center relative overflow-hidden shadow-lg">
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-12">
            <Mic className="w-96 h-96" />
          </div>
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl font-bold leading-tight">Siap Menulis Masa Depan?</h2>
            <p className="text-sm md:text-base text-blue-100 opacity-90 leading-relaxed">
              Gabung dengan ekosistem digital SMK TI Bazma &amp; Pertamina EP. Jadikan magangmu lebih bernilai, produktif, menyenangkan, serta dihargai penuh oleh industri.
            </p>
            <button
              onClick={onStart}
              className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold text-sm shadow-md transition-all active:scale-95"
            >
              Buat Akun Sekarang
            </button>
          </div>
        </section>
      </main>

      {/* Landing footer */}
      <footer className="bg-white border-t border-gray-200 py-8 text-center text-xs text-gray-500 font-mono">
        Pertamina Logbook &copy; 2026. Made with Google AI Studio.
      </footer>
    </div>
  );
}
