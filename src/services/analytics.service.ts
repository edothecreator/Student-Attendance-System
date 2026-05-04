import apiClient from "./axios";
import type {
  AbsenteeismByFiliere,
  AbsenteeismByModule,
  AttendanceTrend,
  DashboardStats,
} from "@/types";

export const analyticsService = {
  async getDashboardStats(): Promise<DashboardStats> {
    const { data } = await apiClient.get<DashboardStats>("/analytics/dashboard");
    return data;
  },

  async getAbsenteeismByFiliere(): Promise<AbsenteeismByFiliere[]> {
    const { data } = await apiClient.get<AbsenteeismByFiliere[]>(
      "/analytics/absenteeism/filiere"
    );
    return data;
  },

  async getAbsenteeismByModule(
    filiereId?: number
  ): Promise<AbsenteeismByModule[]> {
    const qs = filiereId ? `?filiereId=${filiereId}` : "";
    const { data } = await apiClient.get<AbsenteeismByModule[]>(
      `/analytics/absenteeism/module${qs}`
    );
    return data;
  },

  async getAttendanceTrends(
    period: "week" | "month" | "semester" = "month"
  ): Promise<AttendanceTrend[]> {
    const { data } = await apiClient.get<AttendanceTrend[]>(
      `/analytics/trends?period=${period}`
    );
    return data;
  },
};
