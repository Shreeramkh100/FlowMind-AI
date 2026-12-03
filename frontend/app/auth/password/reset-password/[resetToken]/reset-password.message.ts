import type { VerificationStatus } from "@/utils/types/auth.types";

interface ResetPasswordContent {
  title: string;
  message: string;
  footer?: string;
}

export const RESET_PASSWORD_CONTENT: Record<Exclude<VerificationStatus, null>, ResetPasswordContent> = {
  loading: {
    title: "Resetting your password",
    message: "Please wait while we securely update your password.",
  },
  success: {
    title: "Password reset successfully!",
    message: "Your password has been updated successfully.",
    footer: "Redirecting you to sign in...",
  },
  error: {
    title: "Password reset failed",
    message: "We couldn't reset your password.",
    footer: "Please try again or request a new password reset link.",
  },
};
