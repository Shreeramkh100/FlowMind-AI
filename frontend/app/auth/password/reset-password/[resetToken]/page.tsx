import { Suspense } from "react";

import AuthContent from "@/app/auth/components/AuthSection/AuthContent";
import ResetPasswordForm from "@/app/auth/password/reset-password/[resetToken]/components/ResetPasswordForm";
import ResetPasswordSkeleton from "@/app/auth/password/reset-password/[resetToken]/components/ResetPasswordSkeleton";

interface ResetPasswordPageProps {
  params: Promise<{
    resetToken: string;
  }>;
}

export default function ResetPasswordPage({ params }: ResetPasswordPageProps) {
  return (
    <AuthContent title="Reset your password" description="Create a new password for your account.">
      <Suspense fallback={<ResetPasswordSkeleton />}>
        <ResetPasswordContent params={params} />
      </Suspense>
    </AuthContent>
  );
}

async function ResetPasswordContent({ params }: ResetPasswordPageProps) {
  const { resetToken } = await params;

  return <ResetPasswordForm resetToken={resetToken} />;
}
