import apiClient from "./axios";
import { buildQueryString } from "@/lib/utils";
import type {
  Student,
  CreateStudentRequest,
  UpdateStudentRequest,
  PageResponse,
  PageRequest,
  StudentFilters,
} from "@/types";

export const studentsService = {
  async getAll(
    page: PageRequest,
    filters: StudentFilters = {}
  ): Promise<PageResponse<Student>> {
    const qs = buildQueryString({ ...page, ...filters });
    const { data } = await apiClient.get<PageResponse<Student>>(
      `/students${qs}`
    );
    return data;
  },

  async getById(id: number): Promise<Student> {
    const { data } = await apiClient.get<Student>(`/students/${id}`);
    return data;
  },

  async create(payload: CreateStudentRequest): Promise<Student> {
    const { data } = await apiClient.post<Student>("/students", payload);
    return data;
  },

  async update(id: number, payload: UpdateStudentRequest): Promise<Student> {
    const { data } = await apiClient.put<Student>(`/students/${id}`, payload);
    return data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/students/${id}`);
  },

  async search(query: string): Promise<Student[]> {
    const { data } = await apiClient.get<Student[]>(
      `/students/search?q=${encodeURIComponent(query)}`
    );
    return data;
  },
};
