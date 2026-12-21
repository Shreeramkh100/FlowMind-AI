import { z } from "zod";

import { emailSchema, requiredPasswordSchema } from "../auth.validation.js";

export const loginSchema = z.object({
  email: emailSchema,
  password: requiredPasswordSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
