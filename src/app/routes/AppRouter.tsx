import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";
import { AppLayout } from "@/components/layouts/AppLayout";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";
import { StudentsPage } from "@/features/students/pages/StudentsPage";
import { StudentDetailPage } from "@/features/students/pages/StudentDetailPage";
import { AttendancePage } from "@/features/attendance/pages/AttendancePage";
import { MarkAttendancePage } from "@/features/attendance/pages/MarkAttendancePage";
import { JustificationsPage } from "@/features/justifications/pages/JustificationsPage";
import { TeachersPage } from "@/features/teachers/pages/TeachersPage";
import { FilieresPage } from "@/features/filieres/pages/FilieresPage";
import { UnauthorizedPage } from "@/features/auth/pages/UnauthorizedPage";
import { NotFoundPage } from "@/features/auth/pages/NotFoundPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* Admin + Teacher */}
            <Route element={<ProtectedRoute allowedRoles={["ADMIN", "TEACHER"]} />}>
              <Route path="/students" element={<StudentsPage />} />
              <Route path="/students/:id" element={<StudentDetailPage />} />
              <Route path="/attendance/mark" element={<MarkAttendancePage />} />
            </Route>

            {/* Admin only */}
            <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
              <Route path="/teachers" element={<TeachersPage />} />
              <Route path="/filieres" element={<FilieresPage />} />
            </Route>

            {/* All authenticated */}
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/justifications" element={<JustificationsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
