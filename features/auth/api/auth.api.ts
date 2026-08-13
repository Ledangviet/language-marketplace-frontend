import api from "@/shared/api/axios";
import { LoginRequest, RegisterRequest, AuthResponse, ForgotPasswordResponse } from "../types";

// Login: backend sẽ set HttpOnly cookie
export async function login(payload: LoginRequest): Promise<AuthResponse> {
  const { data } = await api.post("/Authentication/login", payload);
  return data;
}

// Register
export async function register(
  payload: RegisterRequest,
): Promise<AuthResponse> {
  const { data } = await api.post("/Authentication/register", payload);
  return data;
}

// Logout: xóa cookie phía server
export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}

// Refresh: backend đọc refresh token từ cookie
export async function refresh(): Promise<AuthResponse> {
  const { data } = await api.post("/Authentication/refresh");
  return data;
}

// Send mail forgot password
export async function sendResetMail(email: string): Promise<ForgotPasswordResponse> {
  const { data } = await api.post("/Authentication/forgot-password", { email });
  return data;
}

// Verify verification code
export async function verifyCode(email: string, token: string): Promise<ForgotPasswordResponse> {
  const { data } = await api.post("/Authentication/verify-reset-token", { email, token });
  return data;
}

// Reset password
export async function resetPassword(email: string, code: string, password: string, confirmPassword: string): Promise<ForgotPasswordResponse> {
  const { data } = await api.post("/Authentication/reset-password", { email, code, password, confirmPassword });
  return data;
}
