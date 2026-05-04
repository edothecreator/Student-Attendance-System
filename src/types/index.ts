// ─── Auth ────────────────────────────────────────────────────────────────────

export type UserRole = "ADMIN" | "TEACHER" | "STUDENT";

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  tokenType: string;
  expiresIn: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

// ─── Filière ─────────────────────────────────────────────────────────────────

export interface Filiere {
  id: number;
  name: string;
  code: string;
  description?: string;
  studentCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFiliereRequest {
  name: string;
  code: string;
  description?: string;
}

// ─── Module ──────────────────────────────────────────────────────────────────

export interface Module {
  id: number;
  name: string;
  code: string;
  credits: number;
  filiereId: number;
  filiereName?: string;
  teacherId?: number;
  teacherName?: string;
  semester: number;
  createdAt: string;
}

export interface CreateModuleRequest {
  name: string;
  code: string;
  credits: number;
  filiereId: number;
  teacherId?: number;
  semester: number;
}

// ─── Student ─────────────────────────────────────────────────────────────────

export type StudentStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";

export interface Student {
  id: number;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  filiereId: number;
  filiereName?: string;
  enrollmentYear: number;
  status: StudentStatus;
  avatarUrl?: string;
  absenceCount?: number;
  attendanceRate?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStudentRequest {
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  filiereId: number;
  enrollmentYear: number;
}

export interface UpdateStudentRequest extends Partial<CreateStudentRequest> {
  status?: StudentStatus;
}

// ─── Teacher ─────────────────────────────────────────────────────────────────

export interface Teacher {
  id: number;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department?: string;
  specialization?: string;
  moduleCount?: number;
  createdAt: string;
}

export interface CreateTeacherRequest {
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department?: string;
  specialization?: string;
}

// ─── Attendance ───────────────────────────────────────────────────────────────

export type AttendanceStatus = "PRESENT" | "ABSENT" | "LATE" | "EXCUSED";

export interface AttendanceRecord {
  id: number;
  studentId: number;
  studentName: string;
  studentCode: string;
  moduleId: number;
  moduleName: string;
  moduleCode: string;
  filiereName: string;
  date: string;
  sessionType: "LECTURE" | "LAB" | "TUTORIAL";
  status: AttendanceStatus;
  markedBy: string;
  notes?: string;
  createdAt: string;
}

export interface MarkAttendanceRequest {
  moduleId: number;
  date: string;
  sessionType: "LECTURE" | "LAB" | "TUTORIAL";
  records: {
    studentId: number;
    status: AttendanceStatus;
    notes?: string;
  }[];
}

export interface AttendanceSession {
  moduleId: number;
  moduleName: string;
  date: string;
  sessionType: "LECTURE" | "LAB" | "TUTORIAL";
  students: {
    id: number;
    studentId: string;
    firstName: string;
    lastName: string;
    status: AttendanceStatus;
  }[];
}

// ─── Justification ────────────────────────────────────────────────────────────

export type JustificationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface Justification {
  id: number;
  attendanceId: number;
  studentId: number;
  studentName: string;
  studentCode: string;
  moduleName: string;
  date: string;
  reason: string;
  description: string;
  status: JustificationStatus;
  documentUrl?: string;
  documentName?: string;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewNotes?: string;
}

export interface SubmitJustificationRequest {
  attendanceId: number;
  reason: string;
  description: string;
  document?: File;
}

export interface ReviewJustificationRequest {
  status: "APPROVED" | "REJECTED";
  reviewNotes?: string;
}

// ─── Analytics ───────────────────────────────────────────────────────────────

export interface AbsenteeismByFiliere {
  filiereName: string;
  filiereCode: string;
  totalSessions: number;
  totalAbsences: number;
  absenteeismRate: number;
}

export interface AbsenteeismByModule {
  moduleName: string;
  moduleCode: string;
  filiereName: string;
  totalSessions: number;
  totalAbsences: number;
  absenteeismRate: number;
}

export interface AttendanceTrend {
  date: string;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  excusedCount: number;
  attendanceRate: number;
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalModules: number;
  totalFilieres: number;
  overallAttendanceRate: number;
  todayAbsences: number;
  pendingJustifications: number;
  recentAbsences: AttendanceRecord[];
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export interface PageRequest {
  page: number;
  size: number;
  sort?: string;
  direction?: "ASC" | "DESC";
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

// ─── API Response ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  timestamp: string;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
  timestamp: string;
}

// ─── Filters ─────────────────────────────────────────────────────────────────

export interface StudentFilters {
  search?: string;
  filiereId?: number;
  status?: StudentStatus;
  enrollmentYear?: number;
}

export interface AttendanceFilters {
  studentId?: number;
  moduleId?: number;
  filiereId?: number;
  status?: AttendanceStatus;
  dateFrom?: string;
  dateTo?: string;
  sessionType?: string;
}

export interface JustificationFilters {
  studentId?: number;
  moduleId?: number;
  status?: JustificationStatus;
  dateFrom?: string;
  dateTo?: string;
}
