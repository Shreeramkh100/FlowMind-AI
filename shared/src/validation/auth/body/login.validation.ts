import { z } from "zod";

import { emailSchema, requiredPasswordSchema } from "../auth.validation.js";

export const loginSchema = z.strictObject({
  email: emailSchema,
  password: requiredPasswordSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const loginBodySchema = {
  body: loginSchema,
};
