import apiClient from "./axios";
import { buildQueryString } from "@/lib/utils";
import type {
  Teacher,
  CreateTeacherRequest,
  PageResponse,
  PageRequest,
} from "@/types";

export const teachersService = {
  async getAll(page: PageRequest): Promise<PageResponse<Teacher>> {
    const qs = buildQueryString(page);
    const { data } = await apiClient.get<PageResponse<Teacher>>(
      `/teachers${qs}`
    );
    return data;
  },

  async getById(id: number): Promise<Teacher> {
    const { data } = await apiClient.get<Teacher>(`/teachers/${id}`);
    return data;
  },

  async create(payload: CreateTeacherRequest): Promise<Teacher> {
    const { data } = await apiClient.post<Teacher>("/teachers", payload);
    return data;
  },

  async update(
    id: number,
    payload: Partial<CreateTeacherRequest>
  ): Promise<Teacher> {
    const { data } = await apiClient.put<Teacher>(`/teachers/${id}`, payload);
    return data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/teachers/${id}`);
  },
};
