import AuthMessageCard from "@/app/auth/components/AuthSection/AuthMessageCard";

export default function VerifyEmailNotice() {
  return (
    <AuthMessageCard
      status="notice"
      title="Check your email"
      message="We've sent a verification link to your registered email address. Please click the link in the email to verify your account."
      footer="Didn't receive the email? Check your spam or junk folder."
    />
  );
}
