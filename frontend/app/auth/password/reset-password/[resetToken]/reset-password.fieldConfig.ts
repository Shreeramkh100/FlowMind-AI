import type { ResetPasswordFormValues } from "@/app/auth/password/reset-password/[resetToken]/reset-password.validation";

type ResetPasswordFieldConfig = {
  id: keyof ResetPasswordFormValues;
  title: string;
  placeholder: string;
  autoComplete: string;
};

export const resetPasswordFields: ResetPasswordFieldConfig[] = [
  {
    id: "password",
    title: "New Password",
    placeholder: "Enter new password",
    autoComplete: "new-password",
  },
  {
    id: "confirmPassword",
    title: "Confirm Password",
    placeholder: "Confirm new password",
    autoComplete: "new-password",
  },
];

export const resetPasswordDefaultValues: ResetPasswordFormValues = {
  password: "",
  confirmPassword: "",
};