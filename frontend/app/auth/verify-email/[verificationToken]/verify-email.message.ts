import type { VerificationStatus } from "@/utils/types/auth.types";

interface VerifyEmailContent {
  title: string;
  message: string;
  footer?: string;
}

export const VERIFY_EMAIL_CONTENT: Record<Exclude<VerificationStatus, null>, VerifyEmailContent> = {
  loading: {
    title: "Verifying your email",
    message: "Please wait while we verify your email address.",
  },
  success: {
    title: "Email verified successfully!",
    message: "Your email address has been verified successfully.",
    footer: "Redirecting you to sign in...",
  },
  error: {
    title: "Email verification failed",
    message: "We couldn't verify your email address.",
    footer: "Please try again or request a new verification link.",
  },
};
