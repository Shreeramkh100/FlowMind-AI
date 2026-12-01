"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import PasswordInput from "@/components/custom/PasswordInput";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { loginUser } from "@/services/auth/auth.services";

import { loginDefaultValues, loginFields } from "@/app/auth/login/login.fieldConfig";
import { loginSchema, type LoginFormValues } from "@/app/auth/login/login.validation";

import { ERROR_MESSAGES } from "@/utils/constants/errorMessages";
import { type APIResponse } from "@/utils/types/auth.types";

export default function LoginForm() {
  const router = useRouter();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefaultValues,
  });

  async function onSubmit(data: LoginFormValues) {
    try {
      const response = await loginUser(data);
      toast.success(response.message);
      router.replace("/projects");
    } catch (error) {
      const message = axios.isAxiosError<APIResponse>(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? ERROR_MESSAGES.LOGIN);
    }
  }

  return (
    <Card className="w-full border-border shadow-sm">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="flex flex-col gap-6 pt-6 pb-6">
          <FieldGroup>
            {loginFields.map((item) => (
              <Controller
                key={item.id}
                name={item.id}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-center justify-between">
                      <FieldLabel htmlFor={item.id}>
                        {item.title}
                      </FieldLabel>

                      {item.id === "password" && (
                        <Link
                          href="/auth/password/forgot-password"
                          className="text-xs text-muted-foreground hover:underline"
                        >
                          Forgot password?
                        </Link>
                      )}
                    </div>
                    {item.type === "password" ? (
                      <PasswordInput
                        {...field}
                        id={item.id}
                        placeholder={item.placeholder}
                        autoComplete={item.autoComplete ?? "off"}
                        aria-invalid={fieldState.invalid}
                        disabled={form.formState.isSubmitting}
                      />
                    ) : (
                      <Input
                        {...field}
                        id={item.id}
                        type={item.type ?? "text"}
                        placeholder={item.placeholder}
                        autoComplete={item.autoComplete ?? "off"}
                        aria-invalid={fieldState.invalid}
                        disabled={form.formState.isSubmitting}
                      />
                    )}

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            ))}
          </FieldGroup>

          <Button
            type="submit"
            className="w-full"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </CardContent>
      </form>
    </Card>
  );
}