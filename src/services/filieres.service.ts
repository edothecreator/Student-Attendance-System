import apiClient from "./axios";
import type { Filiere, CreateFiliereRequest } from "@/types";

export const filieresService = {
  async getAll(): Promise<Filiere[]> {
    const { data } = await apiClient.get<Filiere[]>("/filieres");
    return data;
  },

  async getById(id: number): Promise<Filiere> {
    const { data } = await apiClient.get<Filiere>(`/filieres/${id}`);
    return data;
  },

  async create(payload: CreateFiliereRequest): Promise<Filiere> {
    const { data } = await apiClient.post<Filiere>("/filieres", payload);
    return data;
  },

  async update(
    id: number,
    payload: Partial<CreateFiliereRequest>
  ): Promise<Filiere> {
    const { data } = await apiClient.put<Filiere>(`/filieres/${id}`, payload);
    return data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/filieres/${id}`);
  },
};
