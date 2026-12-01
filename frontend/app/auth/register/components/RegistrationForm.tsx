"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import PasswordInput from "@/components/custom/PasswordInput";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { registerUser } from "@/services/auth/auth.services";

import { registrationDefaultValues, registrationFields } from "../registration.fieldConfig";
import { registrationSchema, type RegistrationFormValues } from "../registration.validation";

import { ERROR_MESSAGES } from "@/utils/constants/errorMessages";
import { type APIResponse } from "@/utils/types/auth.types";

export default function RegistrationForm() {
  const router = useRouter();

  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: registrationDefaultValues,
  });

  async function onSubmit(data: RegistrationFormValues) {
    try {
      const response = await registerUser(data);
      toast.success(response.message);
      router.replace("/auth/verify-email");
    } catch (error) {
      const message = axios.isAxiosError<APIResponse>(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? ERROR_MESSAGES.REGISTRATION);
    }
  }

  return (
    <Card className="w-full border-border shadow-sm">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="flex flex-col gap-6 pt-6 pb-6">
          <FieldGroup>
            {registrationFields.map((item) => (
              <Controller
                key={item.id}
                name={item.id}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={item.id}>
                      {item.title}
                    </FieldLabel>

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
            {form.formState.isSubmitting ? "Creating account..." : "Create Account"}
          </Button>
        </CardContent>
      </form>
    </Card>
  );
}
