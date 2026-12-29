export type AuthMode = "login" | "signup" | "forgot" | "otp";

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  ringSize?: string;
  metalPref?: string;
  dateOfBirth?: string;
  gender?: string;
  relationshipStatus?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface OtpRequestPayload {
  email: string;
}

export interface OtpVerifyPayload {
  email: string;
  code: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  ringSize?: string;
  metalPref?: string;
  newsletter?: boolean;
  dateOfBirth?: string;
  gender?: string;
  relationshipStatus?: string;
  acceptedTerms?: boolean;
  verificationCode?: string;
}

export interface AuthResponse {
  user?: AuthUser;
  token?: string;
  message: string;
}
