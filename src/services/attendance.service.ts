import apiClient from "./axios";
import { buildQueryString } from "@/lib/utils";
import type {
  AttendanceRecord,
  AttendanceSession,
  MarkAttendanceRequest,
  PageResponse,
  PageRequest,
  AttendanceFilters,
} from "@/types";

export const attendanceService = {
  async getAll(
    page: PageRequest,
    filters: AttendanceFilters = {}
  ): Promise<PageResponse<AttendanceRecord>> {
    const qs = buildQueryString({ ...page, ...filters });
    const { data } = await apiClient.get<PageResponse<AttendanceRecord>>(
      `/attendance${qs}`
    );
    return data;
  },

  async getById(id: number): Promise<AttendanceRecord> {
    const { data } = await apiClient.get<AttendanceRecord>(`/attendance/${id}`);
    return data;
  },

  async getSession(
    moduleId: number,
    date: string,
    sessionType: string
  ): Promise<AttendanceSession> {
    const qs = buildQueryString({ moduleId, date, sessionType });
    const { data } = await apiClient.get<AttendanceSession>(
      `/attendance/session${qs}`
    );
    return data;
  },

  async markAttendance(payload: MarkAttendanceRequest): Promise<void> {
    await apiClient.post("/attendance/mark", payload);
  },

  async getStudentAttendance(
    studentId: number,
    filters: AttendanceFilters = {}
  ): Promise<AttendanceRecord[]> {
    const qs = buildQueryString(filters);
    const { data } = await apiClient.get<AttendanceRecord[]>(
      `/attendance/student/${studentId}${qs}`
    );
    return data;
  },

  async exportCsv(filters: AttendanceFilters = {}): Promise<Blob> {
    const qs = buildQueryString(filters);
    const { data } = await apiClient.get<Blob>(`/attendance/export${qs}`, {
      responseType: "blob",
    });
    return data;
  },
};
