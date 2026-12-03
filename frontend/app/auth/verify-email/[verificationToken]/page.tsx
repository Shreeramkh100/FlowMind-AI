import { Suspense } from "react";

import AuthContent from "@/app/auth/components/AuthSection/AuthContent";
import AuthMessageCardSkeleton from "@/app/auth/components/AuthSection/AuthMessageCardSkeleton";
import VerifyEmailToken from "@/app/auth/verify-email/[verificationToken]/components/VerifyEmailToken";

interface VerifyEmailPageProps {
  params: Promise<{
    verificationToken: string;
  }>;
}

export default function VerifyEmailPage({ params }: VerifyEmailPageProps) {
  return (
    <AuthContent title="Verify your email" description="We're verifying your email address. Please wait.">
      <Suspense fallback={<AuthMessageCardSkeleton />}>
        <VerifyEmailContent params={params} />
      </Suspense>
    </AuthContent>
  );
}

async function VerifyEmailContent({ params }: VerifyEmailPageProps) {
  const { verificationToken } = await params;

  return <VerifyEmailToken verificationToken={verificationToken} />;
}
