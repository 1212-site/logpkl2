import { useState } from "react";
import { User, LogbookEntry } from "./types";
import { INITIAL_LOGBOOKS, STUDENTS, SUPERVISORS } from "./data";

// Component imports
import Login from "./components/Login";
import LandingPage from "./components/LandingPage";
import StudentDashboard from "./components/StudentDashboard";
import StudentDailyLog from "./components/StudentDailyLog";
import StudentReports from "./components/StudentReports";
import AdminDashboard from "./components/AdminDashboard";
import AdminApproval from "./components/AdminApproval";
import LaporanDetail from "./components/LaporanDetail";

export default function App() {
  const [screen, setScreen] = useState<string>("landing"); // 'landing', 'login', 'dashboard', 'chat', 'reports', 'laporan_detail', 'admin_dashboard', 'admin_approval'
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [logs, setLogs] = useState<LogbookEntry[]>(INITIAL_LOGBOOKS);
  
  // Dynamic users state with localStorage persistence
  const [students, setStudents] = useState<User[]>(() => {
    const saved = localStorage.getItem("logbook_students");
    return saved ? JSON.parse(saved) : STUDENTS;
  });

  const [supervisors, setSupervisors] = useState<User[]>(() => {
    const saved = localStorage.getItem("logbook_supervisors");
    return saved ? JSON.parse(saved) : SUPERVISORS;
  });

  // Detail visual selection states
  const [selectedLog, setSelectedLog] = useState<LogbookEntry | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<User | null>(null);

  // Callback to register custom student or supervisor dynamically
  const handleRegisterStudent = (newStudent: User) => {
    setStudents((prev) => {
      const updated = [...prev, newStudent];
      localStorage.setItem("logbook_students", JSON.stringify(updated));
      return updated;
    });
  };

  const handleRegisterSupervisor = (newSupervisor: User) => {
    setSupervisors((prev) => {
      const updated = [...prev, newSupervisor];
      localStorage.setItem("logbook_supervisors", JSON.stringify(updated));
      return updated;
    });
  };

  // Authentication Handlers
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    if (user.role === "supervisor") {
      setScreen("admin_dashboard");
    } else {
      setScreen("dashboard");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedLog(null);
    setSelectedStudent(null);
    setScreen("landing");
  };

  // Logbook persistence & addition handlers
  const handleAddLog = (newLogFields: Partial<LogbookEntry>) => {
    if (!currentUser) return;

    const newLog: LogbookEntry = {
      id: `log_${Date.now()}`,
      studentId: currentUser.id,
      studentName: currentUser.name,
      date: newLogFields.date || new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }),
      title: newLogFields.title || "Daily Logbook Entry",
      category: newLogFields.category || "Troubleshooting",
      studentInput: newLogFields.studentInput || "",
      aiFormalized: newLogFields.aiFormalized || "",
      status: "submitted", // Directly submits draf for supervisor ACC
      workHours: "08:30 - 17:00",
      durationHours: 8.5,
      sksPoints: 3,
      images: newLogFields.images || [],
      createdAt: new Date().toISOString()
    };

    setLogs((prev) => [newLog, ...prev]);

    // Increase user streak on new log
    if (currentUser.streakDays !== undefined) {
      currentUser.streakDays += 1;
    }
  };

  // Supervisor ACC approval handler
  const handleApproveLog = (logId: string, reviewerNotes: string) => {
    if (!currentUser) return;

    setLogs((prev) =>
      prev.map((l) =>
        l.id === logId
          ? {
              ...l,
              status: "approved",
              reviewerNotes,
              reviewerName: currentUser.name
            }
          : l
      )
    );
  };

  // Navigation router / conditional template rendering switch-case
  const renderLogin = () => (
    <Login
      onLoginSuccess={handleLoginSuccess}
      students={students}
      supervisors={supervisors}
      onRegisterStudent={handleRegisterStudent}
      onRegisterSupervisor={handleRegisterSupervisor}
    />
  );

  const renderScreen = () => {
    switch (screen) {
      case "landing":
        return <LandingPage onStart={() => setScreen("login")} />;

      case "login":
        return renderLogin();

      case "dashboard":
        if (!currentUser) return renderLogin();
        return (
          <StudentDashboard
            user={currentUser}
            logs={logs}
            onLogout={handleLogout}
            onNavigateTo={setScreen}
            onSelectLog={(log) => {
              setSelectedLog(log);
              setScreen("laporan_detail");
            }}
          />
        );

      case "chat":
        if (!currentUser) return renderLogin();
        return (
          <StudentDailyLog
            user={currentUser}
            onAddLog={handleAddLog}
            onNavigateTo={setScreen}
          />
        );

      case "reports":
        if (!currentUser) return renderLogin();
        return <StudentReports user={currentUser} onNavigateTo={setScreen} />;

      case "laporan_detail":
        if (!selectedLog) return <StudentDashboard user={currentUser!} logs={logs} onLogout={handleLogout} onNavigateTo={setScreen} onSelectLog={() => {}} />;
        return (
          <LaporanDetail
            log={selectedLog}
            onClose={() => {
              setSelectedLog(null);
              setScreen(currentUser?.role === "supervisor" ? "admin_approval" : "dashboard");
            }}
          />
        );

      case "admin_dashboard":
        if (!currentUser || currentUser.role !== "supervisor") {
          return renderLogin();
        }
        return (
          <AdminDashboard
            user={currentUser}
            logs={logs}
            students={students}
            onLogout={handleLogout}
            onSelectStudent={(std) => {
              setSelectedStudent(std);
              setScreen("admin_approval");
            }}
            onAddStudent={handleRegisterStudent}
          />
        );

      case "admin_approval":
        if (!currentUser || currentUser.role !== "supervisor" || !selectedStudent) {
          return renderLogin();
        }
        return (
          <AdminApproval
            student={selectedStudent}
            logs={logs}
            onBack={() => {
              setSelectedStudent(null);
              setScreen("admin_dashboard");
            }}
            onApproveLog={handleApproveLog}
          />
        );

      default:
        return <LandingPage onStart={() => setScreen("login")} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      {renderScreen()}
    </div>
  );
}
