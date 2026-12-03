"use client";
import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Controller, useForm } from "react-hook-form";

import AuthMessageCard from "@/app/auth/components/AuthSection/AuthMessageCard";
import {
  resetPasswordDefaultValues,
  resetPasswordFields,
} from "@/app/auth/password/reset-password/[resetToken]/reset-password.fieldConfig";
import { RESET_PASSWORD_CONTENT } from "@/app/auth/password/reset-password/[resetToken]/reset-password.message";
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/app/auth/password/reset-password/[resetToken]/reset-password.validation";
import PasswordInput from "@/components/custom/PasswordInput";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { resetPassword } from "@/services/auth/auth.services";
import { ERROR_MESSAGES } from "@/utils/constants/errorMessages";

import type { APIResponse, VerificationStatus } from "@/utils/types/auth.types";

interface ResetPasswordFormProps {
  resetToken: string;
}

export default function ResetPasswordForm({ resetToken }: ResetPasswordFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState<VerificationStatus | null>(null);
  const [message, setMessage] = useState("");

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: resetPasswordDefaultValues,
  });

  async function onSubmit(data: ResetPasswordFormValues) {
    setStatus("loading");
    try {
      const response = await resetPassword(resetToken, {
        newPassword: data.password,
      });
      setStatus("success");
      setMessage(response.message);
    } catch (error) {
      setStatus("error");
      const errorMessage = axios.isAxiosError<APIResponse>(error) ? error.response?.data?.message : undefined;
      setMessage(errorMessage ?? ERROR_MESSAGES.RESET_PASSWORD);
    }
  }

  useEffect(() => {
    if (status !== "success") return;

    const redirectTimer = window.setTimeout(() => {
      router.replace("/auth/login");
    }, 3500);

    return () => window.clearTimeout(redirectTimer);
  }, [status, router]);

  if (status) {
    const content = RESET_PASSWORD_CONTENT[status];

    return (
      <AuthMessageCard
        status={status}
        title={content.title}
        message={message || content.message}
        footer={content.footer}
      />
    );
  }

  return (
    <Card className="w-full border-border shadow-sm">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="flex flex-col gap-6 pt-6 pb-6">
          <FieldGroup>
            {resetPasswordFields.map((item) => (
              <Controller
                key={item.id}
                name={item.id}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={item.id}>{item.title}</FieldLabel>

                    <PasswordInput
                      {...field}
                      id={item.id}
                      placeholder={item.placeholder}
                      autoComplete={item.autoComplete ?? "new-password"}
                      aria-invalid={fieldState.invalid}
                      disabled={form.formState.isSubmitting}
                    />

                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            ))}
          </FieldGroup>

          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Resetting Password..." : "Reset Password"}
          </Button>
        </CardContent>
      </form>
    </Card>
  );
}
