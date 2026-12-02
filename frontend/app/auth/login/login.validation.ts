import { z } from "zod";

import { loginEmailSchema, loginPasswordSchema } from "@/utils/validation/auth.validation";

export const loginSchema = z.object({
  email: loginEmailSchema,
  password: loginPasswordSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
