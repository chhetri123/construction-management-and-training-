import {
  AuthResponse,
  SignupCredentials,
  UserCredentials,
} from "@/types/auth.types";
import api from "./api";
import { setAuthToken, removeAuthToken } from "@/lib/cookies";
import { ChangePasswordData, ChangePasswordResponse } from "@/types/auth.types";

interface ForgotPasswordResponse {
  message: string;
  success: boolean;
}

interface VerifyOTPResponse {
  message: string;
  success: boolean;
  data: {
    resetToken: string;
  };
}

interface ResetPasswordResponse {
  message: string;
  success: boolean;
}

class AuthService {
  async login(credentials: UserCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/auth/login", credentials);
    const { accessToken } = response.data.data;
    setAuthToken(accessToken);
    return response.data;
  }

  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(
      "/auth/trainer/signup",
      credentials
    );
    return response.data;
  }

  logout(): void {
    removeAuthToken();
  }

  async verifyGoogleToken(token: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/auth/google", { token });
    const { accessToken } = response.data.data;
    setAuthToken(accessToken);
    return response.data;
  }

  async verifyFacebookToken(token: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/auth/facebook", { token });
    const { accessToken } = response.data.data;
    setAuthToken(accessToken);
    return response.data;
  }

  async getCurrentUser(): Promise<AuthResponse> {
    try {
      const response = await api.get<AuthResponse>("/auth/me");
      return response.data;
    } catch (error) {
      removeAuthToken();
      throw error;
    }
  }

  async changePassword(
    data: ChangePasswordData
  ): Promise<ChangePasswordResponse> {
    const response = await api.put<ChangePasswordResponse>(
      "/user/change-password",
      data
    );
    return response.data;
  }

  async forgotPassword(email: string): Promise<ForgotPasswordResponse> {
    const response = await api.post("/auth/forgot-password", {
      email,
    });
    return response.data;
  }

  async verifyOTP(email: string, otp: string): Promise<VerifyOTPResponse> {
    const response = await api.post("/auth/verify-otp", {
      email,
      otp,
    });
    return response.data;
  }

  async resetPassword(
    token: string,
    password: string,
    confirmPassword: string
  ): Promise<ResetPasswordResponse> {
    const response = await api.post(`/auth/reset-password/${token}`, {
      password,
      confirmPassword,
    });
    return response.data;
  }
}

export const authService = new AuthService();
