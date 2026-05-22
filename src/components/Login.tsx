import React, { useState, FormEvent, useEffect } from "react";
import { User } from "../types";
import { PERTAMINA_LOGO, BAZMA_LOGO, GENERAL_AVATAR } from "../data";
import { Key, Mail, Shield, User as UserIcon, LogIn, ChevronDown, UserPlus, ArrowLeft } from "lucide-react";

interface LoginProps {
  onLoginSuccess: (user: User) => void;
  students: User[];
  supervisors: User[];
  onRegisterStudent: (user: User) => void;
  onRegisterSupervisor: (user: User) => void;
}

export default function Login({
  onLoginSuccess,
  students,
  supervisors,
  onRegisterStudent,
  onRegisterSupervisor
}: LoginProps) {
  // Login States
  const [role, setRole] = useState<"student" | "mentor" | "register">("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("password");
  const [errorMsg, setErrorMsg] = useState("");
  const [showQuickSelect, setShowQuickSelect] = useState(false);

  // Registration States
  const [isRegistering, setIsRegistering] = useState(false);
  const [regRole, setRegRole] = useState<"student" | "supervisor">("student");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("password");
  const [regDivision, setRegDivision] = useState("IT Infrastructure");
  const [regMentor, setRegMentor] = useState("");

  // Sync regMentor with first supervisor
  useEffect(() => {
    if (supervisors.length > 0 && !regMentor) {
      setRegMentor(supervisors[0].name);
    }
  }, [supervisors, regMentor]);

  // Sync default login email on tab switch
  useEffect(() => {
    if (!isRegistering) {
      if (role === "student" && students.length > 1) {
        setEmail(students[1].email); // Prepopulate default student (Alex)
      } else if (role === "mentor" && supervisors.length > 0) {
        setEmail(supervisors[0].email); // Prepopulate Budi Santoso
      }
    }
  }, [role, isRegistering, students, supervisors]);

  // Handle Login Submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const targetList = role === "student" ? students : supervisors;
    const foundUser = targetList.find(
      (u) => u.email.toLowerCase().trim() === email.toLowerCase().trim()
    );

    if (foundUser) {
      onLoginSuccess(foundUser);
    } else {
      setErrorMsg(
        `Email tidak terdaftar sebagai ${
          role === "student" ? "Siswa" : "Pembimbing"
        }. Silakan gunakan tombol Daftar Baru di bawah atau Pilih Akun Cepat.`
      );
    }
  };

  // Handle Dynamic Registration Submission
  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!regName.trim() || !regEmail.trim()) {
      setErrorMsg("Nama dan Email wajib diisi!");
      return;
    }

    const trimmedEmail = regEmail.toLowerCase().trim();
    const emailExists =
      students.some((s) => s.email.toLowerCase() === trimmedEmail) ||
      supervisors.some((s) => s.email.toLowerCase() === trimmedEmail);

    if (emailExists) {
      setErrorMsg("Email ini sudah terdaftar! Gunakan email lain.");
      return;
    }

    const firstTwoLetters = regName.trim().slice(0, 2).toUpperCase();

    if (regRole === "student") {
      // Find mentored division
      const selectedSupervisor = supervisors.find((s) => s.name === regMentor);
      const matchedDivision = selectedSupervisor ? selectedSupervisor.division : regDivision;

      const newStudent: User = {
        id: `std_${Date.now()}`,
        email: trimmedEmail,
        name: regName.trim(),
        role: "student",
        photoUrl: GENERAL_AVATAR,
        division: matchedDivision,
        mentorName: regMentor,
        attendanceRate: 100,
        streakDays: 0,
        initialLogo: firstTwoLetters || "ST"
      };

      onRegisterStudent(newStudent);
      onLoginSuccess(newStudent);
    } else {
      const newSupervisor: User = {
        id: `sup_${Date.now()}`,
        email: trimmedEmail,
        name: regName.trim(),
        role: "mentor",
        photoUrl: GENERAL_AVATAR,
        division: regDivision
      };

      onRegisterSupervisor(newSupervisor);
      onLoginSuccess(newSupervisor);
    }
  };

  const handleQuickSelect = (user: User) => {
    setEmail(user.email);
    setRole(user.role);
    setErrorMsg("");
    setShowQuickSelect(false);
    onLoginSuccess(user);
  };

  // Available division list for supervisor registration
  const DIVISION_OPTIONS = [
    "IT Infrastructure",
    "Database Operations",
    "Cybersecurity & Audit",
    "Software Development",
    "Networking Unit",
    "Systems Analysis",
    "Corporate Communications"
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 py-8">
      {/* Logos */}
      <div className="flex items-center gap-3 mb-8">
        <img src={PERTAMINA_LOGO} alt="Pertamina" className="h-10 object-contain" />
        <div className="h-6 w-px bg-gray-300"></div>
        <img src={BAZMA_LOGO} alt="SMK TI Bazma" className="h-8 object-contain" />
      </div>

      {/* Main card */}
      <div className="w-full max-w-md bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden p-6 md:p-8">
        <div className="text-center mb-6">
          <h2 id="login-title" className="text-2xl font-bold text-gray-900 leading-tight">
            {isRegistering ? "Daftar Akun Baru" : "Pertamina Logbook"}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {isRegistering
              ? "Registrasi Siswa Magang atau Supervisor Industri"
              : "Industrial Internship Management System"}
          </p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-100 font-medium mb-4">
            {errorMsg}
          </div>
        )}

        {!isRegistering ? (
          <>
            {/* Custom Tabs for Login Role selection */}
            <div className="grid grid-cols-2 bg-gray-100 rounded-lg p-1 mb-6">
              <button
                id="btn-login-student"
                type="button"
                className={`py-2 rounded-md font-medium text-xs transition-all flex items-center justify-center gap-2 ${
                  role === "student"
                    ? "bg-white text-blue-700 shadow-sm font-semibold"
                    : "text-gray-500 hover:text-gray-800"
                }`}
                onClick={() => {
                  setRole("student");
                  setErrorMsg("");
                }}
              >
                <UserIcon className="w-4 h-4" />
                Login as Student
              </button>
              <button
                id="btn-login-supervisor"
                type="button"
                className={`py-2 rounded-md font-medium text-xs transition-all flex items-center justify-center gap-2 ${
                  role === "mentor"
                    ? "bg-white text-blue-700 shadow-sm font-semibold"
                    : "text-gray-500 hover:text-gray-800"
                }`}
                onClick={() => {
                  setRole("mentor");
                  setErrorMsg("");
                }}
              >
                <Shield className="w-4 h-4" />
                Login as Supervisor
              </button>
            </div>

            {/* Credentials Login Form */}
            <form id="login-form" onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    id="input-login-email"
                    type="email"
                    required
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Password
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    id="input-login-password"
                    type="password"
                    required
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs py-1">
                <label className="flex items-center gap-2 text-gray-600 select-none cursor-pointer">
                  <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500 border-gray-300" defaultChecked />
                  Remember me
                </label>
                <a href="#" onClick={(e) => e.preventDefault()} className="text-blue-600 hover:underline">
                  Forgot Password?
                </a>
              </div>

              <button
                id="btn-login-submit"
                type="submit"
                className="w-full bg-blue-700 text-white hover:bg-blue-800 font-semibold text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all focus:ring-2 focus:ring-blue-500 active:scale-95 cursor-pointer"
              >
                Masuk
                <LogIn className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-500">
              Belum punya akun?{" "}
              <button
                id="link-go-to-register"
                onClick={() => {
                  setIsRegistering(true);
                  setErrorMsg("");
                }}
                className="text-blue-700 font-bold hover:underline cursor-pointer bg-transparent border-0"
              >
                Daftar Akun Baru
              </button>
            </div>
          </>
        ) : (
          /* REGISTRATION FORM (The Requested "Tambah Akun" Feature) */
          <>
            {/* Custom Tabs for Registering Role selection */}
            <div className="grid grid-cols-2 bg-gray-100 rounded-lg p-1 mb-5">
              <button
                id="btn-reg-role-student"
                type="button"
                className={`py-2 rounded-md font-medium text-xs transition-all flex items-center justify-center gap-2 ${
                  regRole === "student"
                    ? "bg-white text-blue-700 shadow-sm font-semibold"
                    : "text-gray-500 hover:text-gray-800"
                }`}
                onClick={() => {
                  setRegRole("student");
                  setErrorMsg("");
                }}
              >
                <UserIcon className="w-4 h-4" />
                Sebagai Siswa
              </button>
              <button
                id="btn-reg-role-supervisor"
                type="button"
                className={`py-2 rounded-md font-medium text-xs transition-all flex items-center justify-center gap-2 ${
                  regRole === "supervisor"
                    ? "bg-white text-blue-700 shadow-sm font-semibold"
                    : "text-gray-500 hover:text-gray-800"
                }`}
                onClick={() => {
                  setRegRole("supervisor");
                  setErrorMsg("");
                }}
              >
                <Shield className="w-4 h-4" />
                Sebagai Pembimbing
              </button>
            </div>

            <form id="register-form" onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                  <input
                    id="input-reg-name"
                    type="text"
                    required
                    placeholder="Contoh: Muhammad Rafli"
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Alamat Email (Untuk Login)
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                  <input
                    id="input-reg-email"
                    type="email"
                    required
                    placeholder={
                      regRole === "student"
                        ? "nama@smktibazma.sch.id"
                        : "nama@pertamina.com"
                    }
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                  />
                </div>
                <p className="text-[10px] text-gray-400 mt-1">
                  Rekomendasi: gunakan akhiran{" "}
                  {regRole === "student" ? "@smktibazma.sch.id" : "@pertamina.com"}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                  <input
                    id="input-reg-password"
                    type="password"
                    required
                    placeholder="Sandi Anda"
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                  />
                </div>
              </div>

              {regRole === "student" ? (
                /* STUDENT EXTRA REGISTRATION FIELDS */
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Pilih Pembimbing Industri (Mentor)
                  </label>
                  <div className="relative">
                    <Shield className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                    <select
                      id="select-reg-mentor"
                      className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 appearance-none cursor-pointer"
                      value={regMentor}
                      onChange={(e) => setRegMentor(e.target.value)}
                    >
                      {supervisors.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} ({s.division})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Divisi/Biro Anda akan disesuaikan otomatis dengan divisi Pembimbing yang dipilih.
                  </p>
                </div>
              ) : (
                /* SUPERVISOR EXTRA REGISTRATION FIELDS */
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Divisi / Unit Kerja Pertamina
                  </label>
                  <div className="relative">
                    <Shield className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                    <select
                      id="select-reg-division"
                      className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 appearance-none cursor-pointer"
                      value={regDivision}
                      onChange={(e) => setRegDivision(e.target.value)}
                    >
                      {DIVISION_OPTIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  id="btn-reg-cancel"
                  type="button"
                  onClick={() => setIsRegistering(false)}
                  className="w-1/3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Batal
                </button>
                <button
                  id="btn-reg-submit"
                  type="submit"
                  className="w-2/3 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  Daftar &amp; Masuk
                </button>
              </div>
            </form>
          </>
        )}
      </div>

      {/* Quick Select Account Section */}
      <div className="w-full max-w-md mt-6">
        <button
          id="btn-toggle-quick-select"
          onClick={() => setShowQuickSelect(!showQuickSelect)}
          className="w-full bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-gray-700 py-3 px-4 rounded-xl flex justify-between items-center text-sm font-semibold shadow-sm transition-all cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
            </span>
            Pilih Akun Cepat &amp; Demo ({supervisors.length + students.length} User)
          </span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showQuickSelect ? "rotate-180" : ""}`} />
        </button>

        {showQuickSelect && (
          <div className="mt-2 bg-white border border-gray-200 rounded-xl max-h-80 overflow-y-auto p-4 shadow-lg space-y-4">
            <div>
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-blue-700" />
                Daftar Pembimbing / Admin ({supervisors.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {supervisors.map((sup) => (
                  <button
                    key={sup.id}
                    onClick={() => handleQuickSelect(sup)}
                    className="p-2 border border-gray-100 hover:border-blue-400 hover:bg-blue-50 rounded-lg text-left text-xs transition-all flex items-center gap-2 cursor-pointer w-full"
                  >
                    <div className="w-6 h-6 rounded-full overflow-hidden shrink-0 border border-gray-200">
                      <img src={sup.photoUrl} alt={sup.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="truncate">
                      <div className="font-semibold text-gray-950 truncate">{sup.name}</div>
                      <div className="text-[10px] text-gray-500 truncate">{sup.division}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <UserIcon className="w-3.5 h-3.5 text-blue-700" />
                Daftar Siswa Magang ({students.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {students.map((std) => (
                  <button
                    key={std.id}
                    onClick={() => handleQuickSelect(std)}
                    className="p-2 border border-gray-100 hover:border-blue-400 hover:bg-blue-50 rounded-lg text-left text-xs transition-all flex items-center gap-2 cursor-pointer w-full"
                  >
                    <div className="w-6 h-6 rounded-full overflow-hidden shrink-0 border border-gray-200 bg-blue-100 flex items-center justify-center font-bold text-[10px] text-blue-700">
                      {std.id.startsWith("std_adit") || std.id.startsWith("std_alex") ? (
                        <img src={std.photoUrl} alt={std.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        std.initialLogo || "ST"
                      )}
                    </div>
                    <div className="truncate">
                      <div className="font-semibold text-gray-950 truncate">{std.name}</div>
                      <div className="text-[10px] text-gray-500 truncate">{std.division}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer credits */}
      <div className="mt-8 text-center text-[10px] text-gray-400 leading-relaxed font-mono">
        Logbook Anti-Males &copy; 2026<br />
        Joint Internship Program between PT Pertamina (Persero) and SMK TI Bazma.<br />
        Optimized for industrial logging and performance monitoring.
      </div>
    </div>
  );
}
