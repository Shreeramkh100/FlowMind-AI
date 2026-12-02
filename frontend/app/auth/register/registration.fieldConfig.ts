import type { HTMLInputTypeAttribute } from "react";

import type { RegistrationFormValues } from "./registration.validation";

type RegistrationField = {
  id: keyof RegistrationFormValues;
  title: string;
  placeholder: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
};

export const registrationFields = [
  {
    id: "fullName",
    title: "Full Name",
    placeholder: "Enter your full name",
    autoComplete: "name",
  },
  {
    id: "email",
    title: "Email",
    placeholder: "Enter your email",
    type: "email",
    autoComplete: "email",
  },
  {
    id: "userName",
    title: "Username",
    placeholder: "Choose a username",
    autoComplete: "username",
  },
  {
    id: "password",
    title: "Password",
    placeholder: "Enter your password",
    type: "password",
    autoComplete: "new-password",
  },
] satisfies RegistrationField[];

export const registrationDefaultValues: RegistrationFormValues = {
  fullName: "",
  email: "",
  userName: "",
  password: "",
};
