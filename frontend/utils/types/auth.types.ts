export type VerificationStatus = "loading" | "success" | "error";

export type ForgotPasswordStatus = "loading" | "notice" | "error";

export type AuthMessageStatus = VerificationStatus | "notice";

export interface APIResponse {
  statusCode: number;
  message: string;
  success: boolean;
  errors?: Record<string, string>[];
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  userName: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  newPassword: string;
}
