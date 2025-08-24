import { AuthResponse, UserCredentials } from "@/types/auth.types";
import api from "./api";
import { setAuthToken, removeAuthToken } from "@/lib/cookies";

export const AuthService = {
  async login(credentials: UserCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(
      "/auth/admin/login",
      credentials
    );
    const { accessToken } = response.data.data;
    setAuthToken(accessToken);
    return response.data;
  },

  logout(): void {
    removeAuthToken();
  },
  async getCurrentUser(): Promise<AuthResponse> {
    try {
      const response = await api.get<AuthResponse>("/auth/me");
      return response.data;
    } catch (error) {
      removeAuthToken();
      throw error;
    }
  },
};
