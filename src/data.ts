import { User, LogbookEntry } from "./types";

// Logos and Avatars
export const PERTAMINA_LOGO = "https://lh3.googleusercontent.com/aida-public/AB6AXuBK469dvZjrP9YtQscaRg9CX29bfjH4TPJao8KIIpHHMGvZxhl_eluTG4zBC6WzWSDOkpI4B8kONkPv2K0de0fIqxI5EtqYWAUXb01a19nHRhAcjD1C1deZHSmyp63gCzVRtvDK-h4B_0U_HE2PTx2OCe_CO7qbZ21BPO6Hy_zwXnFp2Bz0Ks7zxaGhfNpx7kvrkXuhCc9VEfYrBw_noyVVImCCRxTBMnTL6-rtfL2gTi3rtxJLdGFEH5OO_goSnIGH5nBOZeNj3cg";
export const BAZMA_LOGO = "https://lh3.googleusercontent.com/aida-public/AB6AXuCsJTPcjv_1RBIpgK9AIFEdTiOa0OCuqHhUS-vwpVN9XcLE1FNfqIektCS9zmp8GxjvPVDkxjTvUaApU7Nldf1kTrfcFE31yqQLFjm29vW3oZrPsQ9DZgRgZFdeO2NzX3_9qN37Zk7lYay6yMh6nxWue3O_-y7sqJbgD1ycqjjQMPRMAHDhYL_tI6AC2ni6oqDYjXk4Y3NGTlcZfC57LFIn63afmONDwyIbxZGjNvwFlNSCmQQ43UZK5c_K6ZEsaRJBw2lyPIlorqw";

export const STUDENT_AVATAR_ALEX = "https://lh3.googleusercontent.com/aida-public/AB6AXuDJEnjN0Fi-_d-mjfWjbv7smh054JB3WhCWq_eJ0TdhnT4lj2Q5wq01wehr0bbpET7Cg2ZcT_i1pZt5M-_tl3FZfG6chMLfcRcKSmn6Uvil0IW6bi5YDyqMPmAjNbfacP_Y4lHdeMauvGiadcAUQ4QlF2H-87UF9FSdUpHMXurSHl27Ld93LiS7w0RqKd0uAii9sRg2HmyhLKfHgD1sNnbqaHpHKSV0srOch1zEymHq0XJfMBfZh_lfUeWW2EJlryzY_wnqDRc3lUA";
export const STUDENT_AVATAR_ADITYA = "https://lh3.googleusercontent.com/aida-public/AB6AXuCBmBc54IOb2bjsLZXjp8KLUB3bjxrZafBmmj19jIyBo9CvoNIV8jdsKAZsO68t7LCo-Qy0WVrhtpIXcmHM1F1FvtTtv1_AaSdrfIQ06u7e7zt5X0YGaRtGXju9cCCRemwmp9REM9yjx-vtuwP5Qrw3FnxfakT2mxk2MXc4RvYrgVVouwrh0fB4Z4dfCtXvgBVQYsuJF8pWPwzAeR9HcpBfWfA9YYzQiTxtL3ni6sw3YgKOkVxeoDOjIUSrj_GH9hFDHq6xx9_sE0c";
export const MENTOR_AVATAR_BUDI = "https://lh3.googleusercontent.com/aida-public/AB6AXuBOpS5Qud-Jt3hlXcjZoMoExirGEA0GaKUAQ8DEnGhwXryjx-Z-liI4_Gz8EDOlCTkM_fHRbAKdAXz_tFI5B38I8hrPwyAwabRbhkDnEpo_RduDUy66NVlq3KAjtGO4-8w5Ym-2TzBfJE5kZ6-pCProOsYLzzYB_IRb9qaYq3j64WNIKJDRjwkWTlM2Qh8ClX56p3Bu3Vg79vsLMWr8zA29jIwEX8xYcvbCIWF5qrd4SNnMQ49WCDgLfiuWSc4D0lkfwYJWBUmfOYY";
export const GENERAL_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuBtkxX8XB_RLuTzYt6spFYiBGn4bM4Id-tpGprtE5tMccJfQYhimqsIBQgDyCMzUjENuKpSnwEK-4ySsiKFA63xXtSAgW9J1s_ObO-1f9gojgyETuIU_HwR5soLMplFEquFnsKTGs03bN7kqmg5nQQcKs6rQBWMYULwXmr4h7np7S9DtcGtcPzkCSLQTgpHtRHeVtVDfWuENyjj7KAAcFJeKBWd3x-twZd6ZXPhGA_90oZM-gstgSoLwvluH-4V6OjJKwWi8s85mkc";

// Image attachments for logbooks
export const IMG_LAPTOP_CODE = "https://lh3.googleusercontent.com/aida-public/AB6AXuACatMpv1V6Yxt1_L4fq0J5RvlLCdzyGvKdCMxeJXCaRssy0wzlrpjzfc7mSLBTaXck9g-TNmi69qZW0pZlzlguzFG9Z_jxb0XuLM65DIdtTUUPmq1WeHAzOKlzm0Jk00EG3BCiA6FH1sHsQmmk6YtTyIZ9lIzveraDKOxoOzsKekEvbirvm_DTf8JKEhXdTNhaTGhkD3JyJa7VVmmFkj9zQCVmM8GkUo1tNZUEcNJG74p8SEJDRi-dkm9VuS5ZKg6YVQGj9K72LP4";
export const IMG_COLLABORATION = "https://lh3.googleusercontent.com/aida-public/AB6AXuCa3cNdXgJyiQOfkOm20dfT1hOq-jlop9u-GI78zl9X8ee3_a9BYiAXGS6JLQ0EG3kd96tWWrwb8wtU_jLNpxn4vTE8W4oCGdYU7nqHLw9CzJi9-hWZVjDqDSmgZyV3WPC1OP-xMlT8fId8kCx-M1xEMSjv8NGlwnVl1xfSQ1cIKWDsSkzItGDl9_HdO8hczJI2CuMty3DwdibMkWcvCMRxN4CfrjpIknoDb_tNVjDolt8y4ZGIEIuRQ0pOVpkV79sAgvo-ZuPWq4k";

// Supervisors list (6 admins as requested)
export const SUPERVISORS: User[] = [
  {
    id: "dzikri",
    email: "mdf@gmail.com",
    name: "Muhammad Dzikri Fauzan",
    role: "mentor",
    photoUrl: MENTOR_AVATAR_BUDI,
    division: "SIJA",
    mentorName: "IT Team"
  },
  {
    id: "mirza",
    email: "mbs@gmail.com",
    name: "Mirza Bakti Sukaryana",
    role: "mentor",
    photoUrl: GENERAL_AVATAR,
    division: "SIJA",
    mentorName: "IT Team"
  },
  {
    id: "parni",
    email: "ph@gmail.com",
    name: "Parni Handayani",
    role: "mentor",
    photoUrl: GENERAL_AVATAR,
    division: "SIJA",
    mentorName: "IT Team"
  },
  {
    id: "fatimah",
    email: "fa@gmail.com",
    name: "Fatimah Azzahra",
    role: "mentor",
    photoUrl: GENERAL_AVATAR,
    division: "SIJA",
    mentorName: "IT Team"
  },
  { 
    id: "nanang",
    email: "mfm@gmail.com",
    name: "Muhammad Fadhlurrahman Muzakki",
    role: "mentor",
    photoUrl: GENERAL_AVATAR,
    division: "SIJA",
    mentorName: "IT Team"
  },
  {
    id: "bila",
    email: "res@gmail.com",
    name: "Ristina Eka Salsabila",
    role: "mentor",
    photoUrl: GENERAL_AVATAR,
    division: "SIJA",
    mentorName: "IT Team"
  }
];

// Students list (20 students as requested)
export const STUDENTS: User[] = [
  {
    id: "std_aditya",
    email: "aditya.rahman@smktibazma.sch.id",
    name: "Aditya Rahman",
    role: "student",
    photoUrl: STUDENT_AVATAR_ADITYA,
    division: "IT Infrastructure",
    mentorName: "Budi Santoso",
    attendanceRate: 98,
    streakDays: 14,
    initialLogo: "AR"
  },
  {
    id: "std_alex",
    email: "alex.johnson@smktibazma.sch.id",
    name: "Alex Johnson",
    role: "student",
    photoUrl: STUDENT_AVATAR_ALEX,
    division: "IT Infrastructure",
    mentorName: "Budi Santoso",
    attendanceRate: 80,
    streakDays: 12,
    initialLogo: "AJ"
  },
  {
    id: "std_bima",
    email: "bima.ramadhan@smktibazma.sch.id",
    name: "Bima Ramadhan",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Database Operations",
    mentorName: "Siti Aminah",
    attendanceRate: 96,
    streakDays: 30,
    initialLogo: "BR"
  },
  {
    id: "std_chandra",
    email: "chandra.pratama@smktibazma.sch.id",
    name: "Chandra Pratama",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Software Development",
    mentorName: "Diana Lestari",
    attendanceRate: 91,
    streakDays: 25,
    initialLogo: "CP"
  },
  {
    id: "std_dewi",
    email: "dewi.kusuma@smktibazma.sch.id",
    name: "Dewi Kusuma",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Cybersecurity & Audit",
    mentorName: "Chandra Wijaya",
    attendanceRate: 100,
    streakDays: 31,
    initialLogo: "DK"
  },
  {
    id: "std_eko",
    email: "eko.jaya@smktibazma.sch.id",
    name: "Eko Jaya",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Networking Unit",
    mentorName: "Eko Prasetyo",
    attendanceRate: 87,
    streakDays: 22,
    initialLogo: "EJ"
  },
  {
    id: "std_fajar",
    email: "fajar.shidiq@smktibazma.sch.id",
    name: "Fajar Shidiq",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Software Development",
    mentorName: "Diana Lestari",
    attendanceRate: 95,
    streakDays: 18,
    initialLogo: "FS"
  },
  {
    id: "std_gita",
    email: "gita.permata@smktibazma.sch.id",
    name: "Gita Permata",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Systems Analysis",
    mentorName: "Fitri Handayani",
    attendanceRate: 94,
    streakDays: 20,
    initialLogo: "GP"
  },
  {
    id: "std_hadi",
    email: "hadi.syahputra@smktibazma.sch.id",
    name: "Hadi Syahputra",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "IT Infrastructure",
    mentorName: "Budi Santoso",
    attendanceRate: 92,
    streakDays: 15,
    initialLogo: "HS"
  },
  {
    id: "std_indah",
    email: "indah.lestari@smktibazma.sch.id",
    name: "Indah Lestari",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Database Operations",
    mentorName: "Siti Aminah",
    attendanceRate: 97,
    streakDays: 28,
    initialLogo: "IL"
  },
  {
    id: "std_joko",
    email: "joko.triyono@smktibazma.sch.id",
    name: "Joko Triyono",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Networking Unit",
    mentorName: "Eko Prasetyo",
    attendanceRate: 89,
    streakDays: 11,
    initialLogo: "JT"
  },
  {
    id: "std_kartika",
    email: "kartika.sari@smktibazma.sch.id",
    name: "Kartika Sari",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Cybersecurity & Audit",
    mentorName: "Chandra Wijaya",
    attendanceRate: 96,
    streakDays: 24,
    initialLogo: "KS"
  },
  {
    id: "std_lukman",
    email: "lukman.hakim@smktibazma.sch.id",
    name: "Lukman Hakim",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Systems Analysis",
    mentorName: "Fitri Handayani",
    attendanceRate: 90,
    streakDays: 10,
    initialLogo: "LH"
  },
  {
    id: "std_maya",
    email: "maya.amanda@smktibazma.sch.id",
    name: "Maya Amanda",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Software Development",
    mentorName: "Diana Lestari",
    attendanceRate: 93,
    streakDays: 19,
    initialLogo: "MA"
  },
  {
    id: "std_naufal",
    email: "naufal.alamsyah@smktibazma.sch.id",
    name: "Naufal Alamsyah",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "IT Infrastructure",
    mentorName: "Budi Santoso",
    attendanceRate: 94,
    streakDays: 17,
    initialLogo: "NA"
  },
  {
    id: "std_olivia",
    email: "olivia.putri@smktibazma.sch.id",
    name: "Olivia Putri",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Database Operations",
    mentorName: "Siti Aminah",
    attendanceRate: 98,
    streakDays: 29,
    initialLogo: "OP"
  },
  {
    id: "std_pratama",
    email: "pratama.wijaya@smktibazma.sch.id",
    name: "Pratama Wijaya",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Networking Unit",
    mentorName: "Eko Prasetyo",
    attendanceRate: 91,
    streakDays: 21,
    initialLogo: "PW"
  },
  {
    id: "std_rini",
    email: "rini.astuti@smktibazma.sch.id",
    name: "Rini Astuti",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Cybersecurity & Audit",
    mentorName: "Chandra Wijaya",
    attendanceRate: 95,
    streakDays: 23,
    initialLogo: "RA"
  },
  {
    id: "std_setiawan",
    email: "setiawan.budi@smktibazma.sch.id",
    name: "Setiawan Budi",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "Systems Analysis",
    mentorName: "Fitri Handayani",
    attendanceRate: 92,
    streakDays: 16,
    initialLogo: "SB"
  },
  {
    id: "std_taufik",
    email: "taufik.hidayat@smktibazma.sch.id",
    name: "Taufik Hidayat",
    role: "student",
    photoUrl: GENERAL_AVATAR,
    division: "IT Infrastructure",
    mentorName: "Budi Santoso",
    attendanceRate: 90,
    streakDays: 13,
    initialLogo: "TH"
  }
];

// Initial demo logbooks pre-populated
export const INITIAL_LOGBOOKS: LogbookEntry[] = [
  {
    id: "log_1",
    studentId: "std_alex",
    studentName: "Alex Johnson",
    date: "24 Mei 2024",
    title: "Maintenance Server Rack B12 & PC HRD",
    category: "Troubleshooting",
    studentInput: "Hari ini gue benerin PC HRD yang mati total. Ternyata PSU-nya kena lonjakan listrik semalem. Abis itu lanjut beresin kabel LAN di ruang server.",
    aiFormalized: "Melakukan perbaikan pada workstation Departemen HRD yang mengalami kerusakan Power Supply Unit (PSU) akibat lonjakan arus listrik. Melakukan penggantian komponen dan pengujian stabilitas. Selanjutnya melakukan penataan ulang infrastruktur kabel LAN pada Server Room.",
    status: "submitted",
    workHours: "08:30 - 17:15",
    durationHours: 8.75,
    sksPoints: 3,
    images: [IMG_LAPTOP_CODE, IMG_COLLABORATION],
    createdAt: "2024-05-24T17:15:00Z"
  },
  {
    id: "log_2",
    studentId: "std_alex",
    studentName: "Alex Johnson",
    date: "23 Mei 2024",
    title: "Draft Laporan Mingguan Pertamina",
    category: "Documentation",
    studentInput: "Ngerangkum progres mingguan magang divisi IT, bikin laporannya biar rapi buat dipresentasiin besok ke supervisor.",
    aiFormalized: "Menyusun dan mengonsolidasikan ringkasan laporan progres mingguan program magang pada Divisi Teknologi Informasi (IT) Pertamina EP. Memformat dokumen laporan serta menyiapkan materi presentasi teknis guna pelaporan kinerja berkala kepada penyelia (supervisor).",
    status: "draft",
    workHours: "08:00 - 16:30",
    durationHours: 8.5,
    sksPoints: 2,
    images: [IMG_LAPTOP_CODE],
    createdAt: "2024-05-23T16:30:00Z"
  },
  {
    id: "log_3",
    studentId: "std_alex",
    studentName: "Alex Johnson",
    date: "22 Mei 2024",
    title: "Meeting Koordinasi Supervisor",
    category: "Administration",
    studentInput: "Ikut rapat mingguan koordinasi bareng para supervisor sama mentor Pertamina buat ngebahas progres operasional IT.",
    aiFormalized: "Menghadiri serta secara aktif berpartisipasi dalam rapat mingguan koordinasi operasional bersama dewan mentor dan supervisor divisi IT Pertamina EP. Melakukan sinkronisasi pencapaian target, menyampaikan evaluasi mingguan, serta mencatat arahan strategis penunjang tugas harian.",
    status: "approved",
    reviewerName: "Budi Santoso",
    reviewerNotes: "Laporan sangat baik dan presisi. Pertahankan kinerjamu!",
    workHours: "09:00 - 17:00",
    durationHours: 8,
    sksPoints: 2,
    images: [],
    createdAt: "2024-05-22T17:00:00Z"
  },
  {
    id: "log_4",
    studentId: "std_aditya",
    studentName: "Aditya Rahman",
    date: "24 Okt 2024",
    title: "Network Maintenance & Monitoring",
    category: "Networking",
    studentInput: "Saya mengecek router di lantai 3 dan membersihkan debu pada rack server. Melakukan pengetesan ping ke server pusat.",
    aiFormalized: "Menganalisis performa infrastruktur jaringan pada area lantai 3, melakukan pembersihan fisik perangkat keras (Rack Server), serta memverifikasi konektivitas melalui utilitas ICMP guna memastikan stabilitas layanan data.",
    status: "submitted",
    workHours: "08:30 - 17:00",
    durationHours: 8.5,
    sksPoints: 3,
    images: [IMG_LAPTOP_CODE],
    createdAt: "2024-10-24T17:00:00Z"
  },
  {
    id: "log_5",
    studentId: "std_aditya",
    studentName: "Aditya Rahman",
    date: "23 Okt 2024",
    title: "Weekly Server Inventory Update",
    category: "Database",
    studentInput: "Data inventaris telah diperbarui sesuai standar operasional Pertamina IT Division.",
    aiFormalized: "Melakukan integrasi dan pemutakhiran berkala pangkalan data aset infrastruktur peladen (Server) pada IT Division Pertamina EP sesuai silsilah kepatuhan standar dokumentasi korporat.",
    status: "approved",
    reviewerName: "Budi Santoso",
    reviewerNotes: "Inventarisasi rapi dan tepat.",
    workHours: "08:00 - 16:30",
    durationHours: 8.5,
    sksPoints: 3,
    images: [],
    createdAt: "2024-10-23T16:30:00Z"
  },
  {
    id: "log_6",
    studentId: "std_aditya",
    studentName: "Aditya Rahman",
    date: "22 Okt 2024",
    title: "Software Patch Management",
    category: "Development",
    studentInput: "Update windows pada pc workstation tim finance agar tidak lemot dan aman dari virus.",
    aiFormalized: "Melaksanakan pemutakhiran sistem operasi pada terminal kerja (workstation) departemen Keuangan guna mitigasi kerentanan keamanan siber dan optimalisasi efisiensi komputasi.",
    status: "submitted",
    workHours: "08:30 - 17:15",
    durationHours: 8.75,
    sksPoints: 3,
    images: [IMG_COLLABORATION],
    createdAt: "2024-10-22T17:15:00Z"
  }
];

// Offline fallback Indonesian smart slang rules translator
export function offlineTranslateIndonesian(text: string): { title: string, description: string, category: string } {
  const lowercase = text.toLowerCase();
  let category = "Troubleshooting";
  let title = "Pemeliharaan Sistem";
  let description = "Menginspeksi modul fungsional serta meresolusikan kendala operasional yang ditemukan.";

  // Key-word mappings to categories, titles and descriptions
  if (lowercase.includes("kabel") || lowercase.includes("router") || lowercase.includes("lan") || lowercase.includes("switch") || lowercase.includes("ping") || lowercase.includes("wifi") || lowercase.includes("koneksi") || lowercase.includes("jaringan")) {
    category = "Networking";
    title = "Pemeliharaan & Pemantauan Jaringan";
    description = "Melakukan analisis performa infrastruktur komunikasi jaringan, pemantauan terminal operasional router, penataan ulang medium transmisi fisik (Kabel LAN/Optik), serta validasi keandalan koneksi guna meningkatkan ketersediaan jaringan.";
  } else if (lowercase.includes("database") || lowercase.includes("db") || lowercase.includes("tabel") || lowercase.includes("sql") || lowercase.includes("postgresql") || lowercase.includes("query") || lowercase.includes("data")) {
    category = "Database";
    title = "Konsolidasi & Manajemen Basis Data";
    description = "Melakukan optimasi kueri basis data relasional, menguji integritas penyimpanan sekumpulan entitas skema, serta melakukan migrasi tabel lama ke format penyimpanan modern dengan performa tinggi.";
  } else if (lowercase.includes("coding") || lowercase.includes("react") || lowercase.includes("front") || lowercase.includes("back") || lowercase.includes("bug") || lowercase.includes("program") || lowercase.includes("software") || lowercase.includes("patch") || lowercase.includes("windows") || lowercase.includes("update")) {
    category = "Development";
    title = "Pengembangan Perekayasaan Perangkat Lunak";
    description = "Melaksanakan siklus penyuntingan repositori perangkat lunak fungsional, melakukan refactoring komponen antarmuka, mengevakuasi galat (debugging), serta menguji integrasi mutakhir agar responsif dan kompatibel.";
  } else if (lowercase.includes("laporan") || lowercase.includes("mingguan") || lowercase.includes("jurnal") || lowercase.includes("catat") || lowercase.includes("curhat") || lowercase.includes("dokumen")) {
    category = "Documentation";
    title = "Penyusunan Dokumentasi Teknis Magang";
    description = "Merangkum rincian log aktivitas harian fungsional siswa magang, merancang pelaporan teknis berstruktur, serta menstandarisasikan kosakata formal sesuai standar operasional Pertamina EP.";
  } else if (lowercase.includes("rapat") || lowercase.includes("meeting") || lowercase.includes("koordinasi") || lowercase.includes("bincang") || lowercase.includes("diskusi")) {
    category = "Administration";
    title = "Rapat Koordinasi Operasional IT";
    description = "Menghadiri sesi rapat penyelarasan berkala antara delegasi magang dan pembimbing industri, berbagi kemajuan pengerjaan sasaran, serta merekonsiliasikan fokus tugas operasional mendatang.";
  } else if (lowercase.includes("pc") || lowercase.includes("komputer") || lowercase.includes("mati") || lowercase.includes("benerin") || lowercase.includes("kerusakan") || lowercase.includes("rusak") || lowercase.includes("psu") || lowercase.includes("listrik")) {
    category = "Troubleshooting";
    title = "Penyelesaian Kendala Perangkat Keras Workstation";
    description = "Mengidentifikasi letak anomali kelistrikan internal pada PC Workstation, menguji kompatibilitas Power Supply Unit alternatif, menuntaskan proses pergantian suku cadang, serta memvalidasi kelaikan boot.";
  }

  // If text is rich itself, merge it into description
  if (text.length > 20) {
    // Generate an Indonesian formal version containing sentences of original but phrased formally
    let body = text
      .replace(/gue/g, "penulis")
      .replace(/saya/g, "praktikan")
      .replace(/benerin/g, "memperbaiki")
      .replace(/mati total/g, "mengalami kendala padam total")
      .replace(/abis itu/g, "selanjutnya")
      .replace(/beresin/g, "merapikan penataan")
      .replace(/bikin/g, "membuat")
      .replace(/lemot/g, "mengalami degradasi performa latency")
      .replace(/biar/g, "agar")
      .replace(/ngerangkum/g, "membuat rekapitulasi")
      .replace(/bareng/g, "bersama");

    description = `Melakukan aksi teknis berupa: ${body.charAt(0).toUpperCase() + body.slice(1)} guna menjaga kestabilan operasional dan kepatuhan instruksi supervisor.`;
  }

  return { title, description, category };
}
