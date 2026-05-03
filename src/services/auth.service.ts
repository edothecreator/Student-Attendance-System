import apiClient, { TOKEN_KEY, USER_KEY } from "./axios";
import type { LoginRequest, LoginResponse, User } from "@/types";

// Mock users for demo (no backend required)
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  "admin@school.ma": {
    password: "admin123",
    user: { id: 1, email: "admin@school.ma", firstName: "Admin", lastName: "SAMS", role: "ADMIN" },
  },
  "teacher@school.ma": {
    password: "teacher123",
    user: { id: 2, email: "teacher@school.ma", firstName: "Ahmed", lastName: "Benali", role: "TEACHER" },
  },
  "student@school.ma": {
    password: "student123",
    user: { id: 3, email: "student@school.ma", firstName: "Youssef", lastName: "Alami", role: "STUDENT" },
  },
};

export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    // Try mock first (for demo without backend)
    const mock = MOCK_USERS[credentials.email];
    if (mock && mock.password === credentials.password) {
      const response: LoginResponse = {
        user: mock.user,
        tokens: { accessToken: `mock-token-${Date.now()}`, tokenType: "Bearer", expiresIn: 86400 },
      };
      localStorage.setItem(TOKEN_KEY, response.tokens.accessToken);
      localStorage.setItem(USER_KEY, JSON.stringify(response.user));
      return response;
    }

    // Fall back to real API
    const { data } = await apiClient.post<LoginResponse>("/auth/login", credentials);
    localStorage.setItem(TOKEN_KEY, data.tokens.accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    return data;
  },

  async logout(): Promise<void> {
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      if (token && !token.startsWith("mock-")) {
        await apiClient.post("/auth/logout");
      }
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
  },

  async getProfile(): Promise<User> {
    const { data } = await apiClient.get<User>("/auth/me");
    return data;
  },

  getStoredUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  },

  getStoredToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  },
};
