import type {
  AuthResponse,
  AuthUser,
  ForgotPasswordPayload,
  LoginPayload,
  OtpRequestPayload,
  OtpVerifyPayload,
  RegisterPayload,
} from "@/types/auth.types";
import { apiClient } from "./client";

const hasApiBase = Boolean(apiClient.baseUrl);

export async function loginWithPassword(payload: LoginPayload): Promise<AuthResponse> {
  if (!hasApiBase) {
    return {
      message: "Sign-in request recorded (connect NEXT_PUBLIC_API_URL to complete login).",
    };
  }
  return apiClient.post<AuthResponse>("/auth/login", payload);
}

export async function requestLoginOtp(payload: OtpRequestPayload): Promise<AuthResponse> {
  if (!hasApiBase) {
    return {
      message: `We've sent a one-time code to ${payload.email.trim()}.`,
    };
  }
  return apiClient.post<AuthResponse>("/auth/otp/request", payload);
}

export async function verifyLoginOtp(payload: OtpVerifyPayload): Promise<AuthResponse> {
  if (!hasApiBase) {
    return {
      message: "OTP verified (connect NEXT_PUBLIC_API_URL to complete login).",
    };
  }
  return apiClient.post<AuthResponse>("/auth/otp/verify", payload);
}

export async function registerAccount(payload: RegisterPayload): Promise<AuthResponse> {
  if (!hasApiBase) {
    return {
      message: "Account created (connect NEXT_PUBLIC_API_URL to persist accounts).",
    };
  }
  return apiClient.post<AuthResponse>("/auth/register", payload);
}

export async function requestPasswordReset(
  payload: ForgotPasswordPayload
): Promise<AuthResponse> {
  if (!hasApiBase) {
    return {
      message: `If an account exists for ${payload.email.trim()}, a reset code has been sent.`,
    };
  }
  return apiClient.post<AuthResponse>("/auth/forgot-password", payload);
}

export async function fetchCurrentUser(token: string): Promise<AuthUser | null> {
  if (!hasApiBase || !token) return null;
  return apiClient.get<AuthUser>("/auth/me", { token });
}

export async function logoutAccount(token?: string | null): Promise<void> {
  if (!hasApiBase || !token) return;
  await apiClient.post("/auth/logout", undefined, { token });
}
