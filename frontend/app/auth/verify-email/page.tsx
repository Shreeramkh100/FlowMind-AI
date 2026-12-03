import AuthContent from "@/app/auth/components/AuthSection/AuthContent";
import VerifyEmailNotice from "@/app/auth/verify-email/components/VerifyEmailNotice";

export default function VerifyEmailPage() {
  return (
    <AuthContent title="Verify your email" description="One last step before you can access your account.">
      <VerifyEmailNotice />
    </AuthContent>
  );
}
