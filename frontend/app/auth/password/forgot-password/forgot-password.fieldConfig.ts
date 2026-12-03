import type { ForgotPasswordPayload } from "@/utils/types/auth.types";

type ForgotPasswordFieldConfig = {
  id: keyof ForgotPasswordPayload;
  title: string;
  placeholder: string;
  type: string;
  autoComplete: string;
};

export const forgotPasswordFields: ForgotPasswordFieldConfig[] = [
  {
    id: "email",
    title: "Email Address",
    placeholder: "Enter your registered email",
    type: "email",
    autoComplete: "email",
  },
];

export const forgotPasswordDefaultValues: ForgotPasswordPayload = {
  email: "",
};