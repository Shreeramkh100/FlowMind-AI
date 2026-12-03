"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import axios from "axios";

import AuthMessageCard from "@/app/auth/components/AuthSection/AuthMessageCard";
import { VERIFY_EMAIL_CONTENT } from "@/app/auth/verify-email/[verificationToken]/verify-email.message";
import { verifyEmail } from "@/services/auth/auth.services";
import { ERROR_MESSAGES } from "@/utils/constants/errorMessages";

import type { APIResponse, VerificationStatus } from "@/utils/types/auth.types";

interface VerifyEmailTokenProps {
  verificationToken: string;
}

export default function VerifyEmailToken({ verificationToken }: VerifyEmailTokenProps) {
  const router = useRouter();
  const [status, setStatus] = useState<VerificationStatus>("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!verificationToken) return;

    let isActive = true;
    let redirectTimer: ReturnType<typeof setTimeout> | undefined;

    const verify = async () => {
      try {
        const response = await verifyEmail(verificationToken);

        if (!isActive) return;
        setStatus("success");
        setMessage(response.message);

        redirectTimer = setTimeout(() => {
          router.replace("/auth/login");
        }, 3500);
      } catch (error) {
        if (!isActive) return;

        const errorMessage = axios.isAxiosError<APIResponse>(error) ? error.response?.data?.message : undefined;
        setStatus("error");
        setMessage(errorMessage ?? ERROR_MESSAGES.EMAIL_VERIFICATION);
      }
    };

    void verify();

    return () => {
      isActive = false;

      if (redirectTimer) {
        clearTimeout(redirectTimer);
      }
    };
  }, [verificationToken, router]);

  const content = VERIFY_EMAIL_CONTENT[status];

  return (
    <AuthMessageCard
      status={status}
      title={content.title}
      message={message || content.message}
      footer={content.footer}
    />
  );
}
