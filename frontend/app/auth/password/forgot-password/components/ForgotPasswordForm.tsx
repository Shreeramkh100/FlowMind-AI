"use client";
import { useState } from "react";

import axios from "axios";
import { useForm } from "react-hook-form";

import AuthMessageCard from "@/app/auth/components/AuthSection/AuthMessageCard";
import {
  forgotPasswordDefaultValues,
  forgotPasswordFields,
} from "@/app/auth/password/forgot-password/forgot-password.fieldConfig";
import { FORGOT_PASSWORD_CONTENT } from "@/app/auth/password/forgot-password/forgot-password.message";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { forgotPassword } from "@/services/auth/auth.services";
import { ERROR_MESSAGES } from "@/utils/constants/errorMessages";

import type { APIResponse, ForgotPasswordPayload, ForgotPasswordStatus } from "@/utils/types/auth.types";

export default function ForgotPasswordForm() {
  const [status, setStatus] = useState<ForgotPasswordStatus | null>(null);
  const [message, setMessage] = useState("");

  const form = useForm<ForgotPasswordPayload>({
    defaultValues: forgotPasswordDefaultValues,
  });

  async function onSubmit(data: ForgotPasswordPayload) {
    setStatus("loading");
    try {
      const response = await forgotPassword(data);
      setStatus("notice");
      setMessage(response.message);
      form.reset(forgotPasswordDefaultValues);
    } catch (error) {
      setStatus("error");
      const errorMessage = axios.isAxiosError<APIResponse>(error) ? error.response?.data?.message : undefined;
      setMessage(errorMessage ?? ERROR_MESSAGES.FORGOT_PASSWORD);
    }
  }

  if (status) {
    const content = FORGOT_PASSWORD_CONTENT[status];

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
            {forgotPasswordFields.map((item) => (
              <Field key={item.id}>
                <FieldLabel htmlFor={item.id}>{item.title}</FieldLabel>

                <Input
                  id={item.id}
                  type={item.type}
                  placeholder={item.placeholder}
                  autoComplete={item.autoComplete}
                  required
                  {...form.register(item.id)}
                  disabled={form.formState.isSubmitting}
                />
              </Field>
            ))}
          </FieldGroup>

          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Sending reset link..." : "Send Reset Link"}
          </Button>
        </CardContent>
      </form>
    </Card>
  );
}
