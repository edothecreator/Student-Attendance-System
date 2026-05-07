import apiClient from "./axios";
import { buildQueryString } from "@/lib/utils";
import type {
  Justification,
  SubmitJustificationRequest,
  ReviewJustificationRequest,
  PageResponse,
  PageRequest,
  JustificationFilters,
} from "@/types";

export const justificationsService = {
  async getAll(
    page: PageRequest,
    filters: JustificationFilters = {}
  ): Promise<PageResponse<Justification>> {
    const qs = buildQueryString({ ...page, ...filters });
    const { data } = await apiClient.get<PageResponse<Justification>>(
      `/justifications${qs}`
    );
    return data;
  },

  async getById(id: number): Promise<Justification> {
    const { data } = await apiClient.get<Justification>(
      `/justifications/${id}`
    );
    return data;
  },

  async submit(payload: SubmitJustificationRequest): Promise<Justification> {
    const formData = new FormData();
    formData.append("attendanceId", String(payload.attendanceId));
    formData.append("reason", payload.reason);
    formData.append("description", payload.description);
    if (payload.document) {
      formData.append("document", payload.document);
    }

    const { data } = await apiClient.post<Justification>(
      "/justifications",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    return data;
  },

  async review(
    id: number,
    payload: ReviewJustificationRequest
  ): Promise<Justification> {
    const { data } = await apiClient.patch<Justification>(
      `/justifications/${id}/review`,
      payload
    );
    return data;
  },

  async getStudentJustifications(
    studentId: number
  ): Promise<Justification[]> {
    const { data } = await apiClient.get<Justification[]>(
      `/justifications/student/${studentId}`
    );
    return data;
  },

  async getPending(): Promise<Justification[]> {
    const { data } = await apiClient.get<Justification[]>(
      "/justifications/pending"
    );
    return data;
  },
};
