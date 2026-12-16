export type VerificationStatus = "loading" | "success" | "error";

export type ForgotPasswordStatus = "loading" | "notice" | "error";

export type AuthMessageStatus = VerificationStatus | "notice";

export interface APIResponse {
  statusCode: number;
  message: string;
  success: boolean;
  errors?: Record<string, string>[];
}
