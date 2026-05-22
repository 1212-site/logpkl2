import React, { useState, FormEvent } from "react";
import { LogbookEntry, User } from "../types";
import { PERTAMINA_LOGO, BAZMA_LOGO, GENERAL_AVATAR } from "../data";
import { Shield, Sparkles, LogOut, ChevronRight, FileText, CheckSquare, BellRing, RefreshCw, Plus, X, User as UserIcon } from "lucide-react";

interface AdminDashboardProps {
  user: User;
  logs: LogbookEntry[];
  students: User[];
  onLogout: () => void;
  onSelectStudent: (student: User) => void;
  onAddStudent: (student: User) => void;
}

export default function AdminDashboard({
  user,
  logs,
  students,
  onLogout,
  onSelectStudent,
  onAddStudent
}: AdminDashboardProps) {
  // Modal states for adding a student
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [modalName, setModalName] = useState("");
  const [modalEmail, setModalEmail] = useState("");
  const [modalPassword, setModalPassword] = useState("password");
  const [modalError, setModalError] = useState("");
  const [modalSuccess, setModalSuccess] = useState("");

  // Find which students are monitored by this supervisor derived from dynamic state
  const myStudents = students.filter((s) => s.mentorName === user.name);
  
  // Calculate stats for this division
  const totalPending = logs.filter(
    (l) => myStudents.some((s) => s.id === l.studentId) && l.status === "submitted"
  ).length;

  // Handle adding student via dashboard modal
  const handleModalSubmit = (e: FormEvent) => {
    e.preventDefault();
    setModalError("");
    setModalSuccess("");

    if (!modalName.trim() || !modalEmail.trim()) {
      setModalError("Nama lengkap dan Email harus diisi!");
      return;
    }

    const trimmedEmail = modalEmail.toLowerCase().trim();
    const emailExists = students.some((s) => s.email.toLowerCase() === trimmedEmail);

    if (emailExists) {
      setModalError("Email siswa tersebut sudah terdaftar!");
      return;
    }

    const firstTwoLetters = modalName.trim().slice(0, 2).toUpperCase();

    const newStudent: User = {
      id: `std_${Date.now()}`,
      email: trimmedEmail,
      name: modalName.trim(),
      role: "student",
      photoUrl: GENERAL_AVATAR,
      division: user.division,
      mentorName: user.name,
      attendanceRate: 100,
      streakDays: 0,
      initialLogo: firstTwoLetters || "ST"
    };

    onAddStudent(newStudent);
    
    // Clear inputs and show success message temporarily
    setModalName("");
    setModalEmail("");
    setModalPassword("password");
    setModalSuccess(`Siswa "${newStudent.name}" berhasil ditambahkan ke bimbingan Anda!`);
    
    setTimeout(() => {
      setModalSuccess("");
      setShowAddStudentModal(false);
    }, 2000);
  };

  return (
    <div className="bg-gray-50 text-gray-900 font-sans min-h-screen">
      {/* Top Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 flex justify-between items-center h-16 px-4 md:px-8 max-w-7xl mx-auto shadow-xs">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-blue-700" />
          <h1 className="text-lg font-bold text-gray-900 font-sans">Pertamina Logbook Admin Portal</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <img src={PERTAMINA_LOGO} alt="Pertamina" className="h-6 object-contain hidden sm:block" />
          <div className="h-4 w-px bg-gray-300 hidden sm:block"></div>
          <img src={BAZMA_LOGO} alt="SMK TI Bazma" className="h-6 object-contain hidden sm:block" />
          <div className="w-10 h-10 rounded-full border border-gray-200 overflow-hidden shrink-0">
            <img src={user.photoUrl} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <button
            onClick={onLogout}
            className="p-1 px-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-blue-700 font-bold text-xs uppercase tracking-widest block mb-1">
              SUPERVISOR CONTROL PANEL
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 leading-tight">
              Welcome back, {user.name}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              You have <span className="font-extrabold text-blue-700 p-0.5 bg-blue-50 rounded">{totalPending} pending student logbooks</span> under your {user.division} division.
            </p>
          </div>
        </section>

        {/* Counters block */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-2xl font-black text-amber-600 leading-none">{totalPending}</span>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-1.5">Pending ACC</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <CheckSquare className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-2xl font-black text-blue-700 leading-none">4</span>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-1.5">Needs Feedback Notes</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-2xl font-black text-green-700 leading-none">148</span>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-1.5">Approved Corporate-wide</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-green-50 text-green-700 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Content Section: Student List & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Student list column */}
          <section className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-2 pb-2 border-b border-gray-100">
              <div>
                <h3 className="text-base font-bold text-gray-900">List of Monitored Students ({myStudents.length})</h3>
                <p className="text-xs text-gray-400">Select any student to audit and approve daily logbooks.</p>
              </div>
              <button
                id="btn-admin-add-student"
                onClick={() => setShowAddStudentModal(true)}
                className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2 px-3.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Siswa Magang
              </button>
            </div>

            <div className="divide-y divide-gray-100">
              {myStudents.length === 0 ? (
                <div className="text-center py-12 text-gray-400 space-y-2">
                  <UserIcon className="w-10 h-10 mx-auto text-gray-300" />
                  <p className="text-sm font-semibold">Belum ada siswa magang di bimbingan Anda.</p>
                  <p className="text-xs">Klik tombol "Tambah Siswa Magang" di atas untuk menambahkan siswa baru.</p>
                </div>
              ) : (
                myStudents.map((std) => {
                  // Count pending ACC for this specific student
                  const studentPending = logs.filter(
                    (l) => l.studentId === std.id && l.status === "submitted"
                  ).length;

                  return (
                    <div
                      key={std.id}
                      onClick={() => onSelectStudent(std)}
                      className="py-4 flex items-center justify-between hover:bg-gray-50/50 cursor-pointer transition-colors px-1"
                    >
                      <div className="flex items-center gap-3 truncate">
                        <div className="w-11 h-11 bg-blue-100 text-blue-700 font-bold rounded-full overflow-hidden shrink-0 flex items-center justify-center border border-gray-100">
                          {std.id.startsWith("std_alex") || std.id.startsWith("std_adit") ? (
                            <img src={std.photoUrl} alt={std.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            std.initialLogo || "ST"
                          )}
                        </div>
                        <div className="truncate">
                          <h4 className="font-extrabold text-sm text-gray-900 truncate">{std.name}</h4>
                          <p className="text-[11px] text-gray-400 truncate mt-0.5">{std.division} &bull; Streak: {std.streakDays || 0} hari</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {studentPending > 0 ? (
                          <span className="px-2.5 py-1 text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 rounded-full">
                            {studentPending} Pending ACC
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 text-[10px] font-bold bg-gray-50 text-gray-500 border border-gray-200 rounded-full">
                            All Clean
                          </span>
                        )}
                        
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* Quick actions panel */}
          <section className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-gray-900">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-50 border border-blue-100 hover:bg-blue-100/60 text-blue-800 text-xs font-bold py-3 px-4 rounded-xl text-left flex items-center gap-2 transition-all active:scale-95 cursor-pointer">
                  <FileText className="w-4.5 h-4.5" />
                  Unduh Rekap Bulanan (.XLSX)
                </button>
                <button className="w-full bg-amber-50 border border-amber-100/60 hover:bg-amber-100/40 text-amber-800 text-xs font-bold py-3 px-4 rounded-xl text-left flex items-center gap-2 transition-all active:scale-95 cursor-pointer">
                  <BellRing className="w-4.5 h-4.5" />
                  Kirim Broadcast Pengingat
                </button>
                <button className="w-full bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-700 text-xs font-bold py-3 px-4 rounded-xl text-left flex items-center gap-2 transition-all active:scale-95 cursor-pointer">
                  <RefreshCw className="w-4.5 h-4.5" />
                  Sinkronisasi Dapodik Guru
                </button>
              </div>
            </div>

            {/* School details Box */}
            <div className="bg-blue-700 text-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-6 translate-y-6">
                <Shield className="w-32 h-32" />
              </div>
              <h4 className="font-extrabold text-sm mb-2">Didorong oleh Kemitraan</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Platform ini memastikan logbook magang industri bersinergi penuh antara sekolah SMK TI Bazma dengan kebijakan standarisasi PT Pertamina EP.
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Tambah Siswa Modal Dialog (The Requested Feature) */}
      {showAddStudentModal && (
        <div id="add-student-modal" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl w-full max-w-md border border-gray-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-blue-700 text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-base">Tambah Siswa Magang Baru</h3>
                <p className="text-xs text-blue-100 mt-0.5">Akun akan otomatis terhubung ke bimbingan Anda</p>
              </div>
              <button
                onClick={() => {
                  setShowAddStudentModal(false);
                  setModalError("");
                  setModalSuccess("");
                }}
                className="p-1 hover:bg-blue-800 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="p-6 space-y-4">
              {modalError && (
                <div className="bg-red-50 text-red-600 border border-red-100 rounded-lg p-3 text-xs font-semibold">
                  {modalError}
                </div>
              )}

              {modalSuccess && (
                <div className="bg-green-50 text-green-700 border border-green-100 rounded-lg p-3 text-xs font-semibold">
                  {modalSuccess}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nama Lengkap Siswa</label>
                <input
                  id="modal-student-name"
                  type="text"
                  required
                  placeholder="Contoh: Muhammad Akhyar"
                  className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  value={modalName}
                  onChange={(e) => setModalName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Siswa</label>
                <input
                  id="modal-student-email"
                  type="email"
                  required
                  placeholder="nama@smktibazma.sch.id"
                  className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  value={modalEmail}
                  onChange={(e) => setModalEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Kata Sandi Default</label>
                <input
                  id="modal-student-password"
                  type="password"
                  required
                  placeholder="password"
                  className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  value={modalPassword}
                  onChange={(e) => setModalPassword(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Divisi Magang</label>
                <input
                  type="text"
                  disabled
                  className="w-full bg-gray-50 border border-gray-200 text-gray-500 rounded-lg py-2.5 px-3 text-sm"
                  value={user.division}
                />
                <p className="text-[10px] text-gray-400 mt-1">Divisi disamakan otomatis dengan unit kerja Anda ({user.division}).</p>
              </div>

              <div className="flex gap-3 pt-2 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddStudentModal(false);
                    setModalError("");
                    setModalSuccess("");
                  }}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-bold text-gray-700 transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-xl text-xs font-bold text-white shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
