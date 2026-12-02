import type { HTMLInputTypeAttribute } from "react";

import type { LoginFormValues } from "./login.validation";

type LoginField = {
  id: keyof LoginFormValues;
  title: string;
  placeholder: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
};

export const loginFields = [
  {
    id: "email",
    title: "Email",
    placeholder: "Enter your email",
    type: "email",
    autoComplete: "email",
  },
  {
    id: "password",
    title: "Password",
    placeholder: "Enter your password",
    type: "password",
    autoComplete: "current-password",
  },
] satisfies LoginField[];

export const loginDefaultValues: LoginFormValues = {
  email: "",
  password: "",
};
