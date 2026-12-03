import type { ForgotPasswordStatus } from "@/utils/types/auth.types";

interface ForgotPasswordContent {
  title: string;
  message: string;
  footer?: string;
}

export const FORGOT_PASSWORD_CONTENT: Record<ForgotPasswordStatus, ForgotPasswordContent> = {
  loading: {
    title: "Sending reset link",
    message: "Please wait while we process your request.",
  },
  notice: {
    title: "Check your email",
    message: "If an account exists, a password reset link will be sent",
    footer: "Didn't receive the email? Check your spam or junk folder.",
  },
  error: {
    title: "Request failed",
    message: "We couldn't process your request.",
    footer: "Please try again later.",
  },
};
