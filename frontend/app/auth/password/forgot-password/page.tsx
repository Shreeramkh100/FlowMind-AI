import AuthContent from "@/app/auth/components/AuthSection/AuthContent";
import ForgotPasswordForm from "@/app/auth/password/forgot-password/components/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthContent
      title="Forgot password?"
      description="Enter your registered email address. We'll send you a link to reset your password."
    >
      <ForgotPasswordForm />
    </AuthContent>
  );
}
