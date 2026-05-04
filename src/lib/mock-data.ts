import type {
  Student,
  Teacher,
  Filiere,
  Module,
  AttendanceRecord,
  Justification,
  DashboardStats,
  AbsenteeismByFiliere,
  AbsenteeismByModule,
  AttendanceTrend,
} from "@/types";

export const mockFilieres: Filiere[] = [
  { id: 1, name: "Génie Informatique", code: "GI", studentCount: 120, createdAt: "2023-09-01T00:00:00Z", updatedAt: "2024-01-01T00:00:00Z" },
  { id: 2, name: "Génie Civil", code: "GC", studentCount: 95, createdAt: "2023-09-01T00:00:00Z", updatedAt: "2024-01-01T00:00:00Z" },
  { id: 3, name: "Génie Électrique", code: "GE", studentCount: 80, createdAt: "2023-09-01T00:00:00Z", updatedAt: "2024-01-01T00:00:00Z" },
  { id: 4, name: "Génie Mécanique", code: "GM", studentCount: 75, createdAt: "2023-09-01T00:00:00Z", updatedAt: "2024-01-01T00:00:00Z" },
];

export const mockTeachers: Teacher[] = [
  { id: 1, employeeId: "T001", firstName: "Ahmed", lastName: "Benali", email: "a.benali@school.ma", phone: "+212 6 12 34 56 78", department: "Informatique", specialization: "IA & ML", moduleCount: 3, createdAt: "2022-09-01T00:00:00Z" },
  { id: 2, employeeId: "T002", firstName: "Fatima", lastName: "Zahra", email: "f.zahra@school.ma", phone: "+212 6 98 76 54 32", department: "Mathématiques", specialization: "Algèbre", moduleCount: 2, createdAt: "2022-09-01T00:00:00Z" },
  { id: 3, employeeId: "T003", firstName: "Karim", lastName: "Mansouri", email: "k.mansouri@school.ma", department: "Physique", specialization: "Électronique", moduleCount: 4, createdAt: "2021-09-01T00:00:00Z" },
  { id: 4, employeeId: "T004", firstName: "Nadia", lastName: "Chraibi", email: "n.chraibi@school.ma", department: "Informatique", specialization: "Réseaux", moduleCount: 2, createdAt: "2023-01-15T00:00:00Z" },
];

export const mockStudents: Student[] = [
  { id: 1, studentId: "GI2021001", firstName: "Youssef", lastName: "Alami", email: "y.alami@student.ma", phone: "+212 6 11 22 33 44", filiereId: 1, filiereName: "Génie Informatique", enrollmentYear: 2021, status: "ACTIVE", absenceCount: 3, attendanceRate: 94.5, createdAt: "2021-09-15T00:00:00Z", updatedAt: "2024-01-10T00:00:00Z" },
  { id: 2, studentId: "GI2021002", firstName: "Salma", lastName: "Benkirane", email: "s.benkirane@student.ma", filiereId: 1, filiereName: "Génie Informatique", enrollmentYear: 2021, status: "ACTIVE", absenceCount: 7, attendanceRate: 88.2, createdAt: "2021-09-15T00:00:00Z", updatedAt: "2024-01-10T00:00:00Z" },
  { id: 3, studentId: "GI2022001", firstName: "Omar", lastName: "Tazi", email: "o.tazi@student.ma", filiereId: 1, filiereName: "Génie Informatique", enrollmentYear: 2022, status: "ACTIVE", absenceCount: 1, attendanceRate: 98.1, createdAt: "2022-09-15T00:00:00Z", updatedAt: "2024-01-10T00:00:00Z" },
  { id: 4, studentId: "GC2021001", firstName: "Imane", lastName: "Rachidi", email: "i.rachidi@student.ma", filiereId: 2, filiereName: "Génie Civil", enrollmentYear: 2021, status: "ACTIVE", absenceCount: 12, attendanceRate: 79.3, createdAt: "2021-09-15T00:00:00Z", updatedAt: "2024-01-10T00:00:00Z" },
  { id: 5, studentId: "GC2022001", firstName: "Hamza", lastName: "Idrissi", email: "h.idrissi@student.ma", filiereId: 2, filiereName: "Génie Civil", enrollmentYear: 2022, status: "SUSPENDED", absenceCount: 25, attendanceRate: 58.7, createdAt: "2022-09-15T00:00:00Z", updatedAt: "2024-01-10T00:00:00Z" },
  { id: 6, studentId: "GE2021001", firstName: "Zineb", lastName: "Moussaoui", email: "z.moussaoui@student.ma", filiereId: 3, filiereName: "Génie Électrique", enrollmentYear: 2021, status: "ACTIVE", absenceCount: 5, attendanceRate: 91.8, createdAt: "2021-09-15T00:00:00Z", updatedAt: "2024-01-10T00:00:00Z" },
  { id: 7, studentId: "GM2022001", firstName: "Anas", lastName: "Berrada", email: "a.berrada@student.ma", filiereId: 4, filiereName: "Génie Mécanique", enrollmentYear: 2022, status: "ACTIVE", absenceCount: 2, attendanceRate: 96.4, createdAt: "2022-09-15T00:00:00Z", updatedAt: "2024-01-10T00:00:00Z" },
  { id: 8, studentId: "GI2023001", firstName: "Rania", lastName: "Hajji", email: "r.hajji@student.ma", filiereId: 1, filiereName: "Génie Informatique", enrollmentYear: 2023, status: "ACTIVE", absenceCount: 0, attendanceRate: 100, createdAt: "2023-09-15T00:00:00Z", updatedAt: "2024-01-10T00:00:00Z" },
];

export const mockAttendanceRecords: AttendanceRecord[] = [
  { id: 1, studentId: 1, studentName: "Youssef Alami", studentCode: "GI2021001", moduleId: 1, moduleName: "Algorithmes Avancés", moduleCode: "GI-AA-301", filiereName: "Génie Informatique", date: "2024-05-06", sessionType: "LECTURE", status: "PRESENT", markedBy: "Ahmed Benali", createdAt: "2024-05-06T09:00:00Z" },
  { id: 2, studentId: 2, studentName: "Salma Benkirane", studentCode: "GI2021002", moduleId: 1, moduleName: "Algorithmes Avancés", moduleCode: "GI-AA-301", filiereName: "Génie Informatique", date: "2024-05-06", sessionType: "LECTURE", status: "ABSENT", markedBy: "Ahmed Benali", createdAt: "2024-05-06T09:00:00Z" },
  { id: 3, studentId: 3, studentName: "Omar Tazi", studentCode: "GI2022001", moduleId: 1, moduleName: "Algorithmes Avancés", moduleCode: "GI-AA-301", filiereName: "Génie Informatique", date: "2024-05-06", sessionType: "LECTURE", status: "LATE", markedBy: "Ahmed Benali", createdAt: "2024-05-06T09:00:00Z" },
  { id: 4, studentId: 4, studentName: "Imane Rachidi", studentCode: "GC2021001", moduleId: 2, moduleName: "Résistance des Matériaux", moduleCode: "GC-RM-201", filiereName: "Génie Civil", date: "2024-05-07", sessionType: "LAB", status: "ABSENT", markedBy: "Karim Mansouri", createdAt: "2024-05-07T10:00:00Z" },
  { id: 5, studentId: 5, studentName: "Hamza Idrissi", studentCode: "GC2022001", moduleId: 2, moduleName: "Résistance des Matériaux", moduleCode: "GC-RM-201", filiereName: "Génie Civil", date: "2024-05-07", sessionType: "LAB", status: "ABSENT", markedBy: "Karim Mansouri", createdAt: "2024-05-07T10:00:00Z" },
  { id: 6, studentId: 6, studentName: "Zineb Moussaoui", studentCode: "GE2021001", moduleId: 3, moduleName: "Électronique Numérique", moduleCode: "GE-EN-301", filiereName: "Génie Électrique", date: "2024-05-08", sessionType: "TUTORIAL", status: "PRESENT", markedBy: "Karim Mansouri", createdAt: "2024-05-08T14:00:00Z" },
  { id: 7, studentId: 1, studentName: "Youssef Alami", studentCode: "GI2021001", moduleId: 1, moduleName: "Algorithmes Avancés", moduleCode: "GI-AA-301", filiereName: "Génie Informatique", date: "2024-05-03", sessionType: "LECTURE", status: "ABSENT", markedBy: "Ahmed Benali", createdAt: "2024-05-03T09:00:00Z" },
  { id: 8, studentId: 7, studentName: "Anas Berrada", studentCode: "GM2022001", moduleId: 4, moduleName: "Mécanique des Fluides", moduleCode: "GM-MF-201", filiereName: "Génie Mécanique", date: "2024-05-08", sessionType: "LECTURE", status: "EXCUSED", markedBy: "Fatima Zahra", createdAt: "2024-05-08T08:00:00Z" },
];

export const mockJustifications: Justification[] = [
  { id: 1, attendanceId: 2, studentId: 2, studentName: "Salma Benkirane", studentCode: "GI2021002", moduleName: "Algorithmes Avancés", date: "2024-05-06", reason: "Maladie", description: "J'étais malade avec de la fièvre. Certificat médical joint.", status: "PENDING", documentName: "certificat_medical.pdf", submittedAt: "2024-05-07T10:30:00Z" },
  { id: 2, attendanceId: 4, studentId: 4, studentName: "Imane Rachidi", studentCode: "GC2021001", moduleName: "Résistance des Matériaux", date: "2024-05-07", reason: "Urgence familiale", description: "Urgence médicale familiale nécessitant ma présence.", status: "APPROVED", submittedAt: "2024-05-08T09:00:00Z", reviewedAt: "2024-05-08T14:00:00Z", reviewedBy: "Karim Mansouri", reviewNotes: "Justification acceptée. Bon rétablissement." },
  { id: 3, attendanceId: 7, studentId: 1, studentName: "Youssef Alami", studentCode: "GI2021001", moduleName: "Algorithmes Avancés", date: "2024-05-03", reason: "Convocation administrative", description: "Convoqué par l'administration pour régularisation de dossier.", status: "REJECTED", submittedAt: "2024-05-04T11:00:00Z", reviewedAt: "2024-05-05T10:00:00Z", reviewedBy: "Ahmed Benali", reviewNotes: "Justification insuffisante. Veuillez fournir un document officiel." },
  { id: 4, attendanceId: 5, studentId: 5, studentName: "Hamza Idrissi", studentCode: "GC2022001", moduleName: "Résistance des Matériaux", date: "2024-05-07", reason: "Transport", description: "Problème de transport en commun, grève des bus.", status: "PENDING", submittedAt: "2024-05-08T08:00:00Z" },
];

export const mockDashboardStats: DashboardStats = {
  totalStudents: 370,
  totalTeachers: 28,
  totalModules: 45,
  totalFilieres: 4,
  overallAttendanceRate: 87.3,
  todayAbsences: 14,
  pendingJustifications: 8,
  recentAbsences: mockAttendanceRecords.filter((r) => r.status === "ABSENT").slice(0, 5),
};

export const mockAbsenteeismByFiliere: AbsenteeismByFiliere[] = [
  { filiereName: "Génie Informatique", filiereCode: "GI", totalSessions: 1200, totalAbsences: 144, absenteeismRate: 12.0 },
  { filiereName: "Génie Civil", filiereCode: "GC", totalSessions: 950, totalAbsences: 190, absenteeismRate: 20.0 },
  { filiereName: "Génie Électrique", filiereCode: "GE", totalSessions: 800, totalAbsences: 96, absenteeismRate: 12.0 },
  { filiereName: "Génie Mécanique", filiereCode: "GM", totalSessions: 750, totalAbsences: 82, absenteeismRate: 10.9 },
];

export const mockAbsenteeismByModule: AbsenteeismByModule[] = [
  { moduleName: "Algorithmes Avancés", moduleCode: "GI-AA-301", filiereName: "GI", totalSessions: 300, totalAbsences: 24, absenteeismRate: 8.0 },
  { moduleName: "Résistance des Matériaux", moduleCode: "GC-RM-201", filiereName: "GC", totalSessions: 250, totalAbsences: 55, absenteeismRate: 22.0 },
  { moduleName: "Électronique Numérique", moduleCode: "GE-EN-301", filiereName: "GE", totalSessions: 200, totalAbsences: 18, absenteeismRate: 9.0 },
  { moduleName: "Mécanique des Fluides", moduleCode: "GM-MF-201", filiereName: "GM", totalSessions: 180, totalAbsences: 14, absenteeismRate: 7.8 },
  { moduleName: "Base de Données", moduleCode: "GI-BD-201", filiereName: "GI", totalSessions: 280, totalAbsences: 42, absenteeismRate: 15.0 },
  { moduleName: "Thermodynamique", moduleCode: "GM-TD-301", filiereName: "GM", totalSessions: 220, totalAbsences: 33, absenteeismRate: 15.0 },
];

export const mockAttendanceTrends: AttendanceTrend[] = [
  { date: "2024-04-01", presentCount: 310, absentCount: 42, lateCount: 12, excusedCount: 6, attendanceRate: 87.3 },
  { date: "2024-04-08", presentCount: 325, absentCount: 35, lateCount: 8, excusedCount: 2, attendanceRate: 89.8 },
  { date: "2024-04-15", presentCount: 298, absentCount: 55, lateCount: 15, excusedCount: 2, attendanceRate: 83.1 },
  { date: "2024-04-22", presentCount: 340, absentCount: 28, lateCount: 6, excusedCount: 4, attendanceRate: 92.4 },
  { date: "2024-04-29", presentCount: 315, absentCount: 48, lateCount: 10, excusedCount: 7, attendanceRate: 86.3 },
  { date: "2024-05-06", presentCount: 330, absentCount: 38, lateCount: 9, excusedCount: 3, attendanceRate: 89.2 },
];
