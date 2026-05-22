export type UserRole = "student" | "mentor";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  photoUrl: string;
  division?: string;
  mentorName?: string;
  attendanceRate?: number;
  streakDays?: number;
  initialLogo?: string;
}

export type LogbookStatus = "draft" | "submitted" | "approved";

export interface LogbookEntry {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // e.g., "24 Mei 2024" or "2024-05-24"
  title: string;
  category: "Troubleshooting" | "Networking" | "Database" | "Development" | "Administration" | "Documentation";
  studentInput: string;
  aiFormalized: string;
  status: LogbookStatus;
  reviewerNotes?: string;
  reviewerName?: string;
  workHours: string;      // e.g., "08:30 - 17:15"
  durationHours: number;  // e.g., 8.75
  sksPoints: number;      // e.g., 3
  images: string[];       // array of base64 or source url strings
  createdAt: string;
}
