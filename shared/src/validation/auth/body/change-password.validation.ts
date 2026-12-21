import { z } from "zod";

import { requiredPasswordSchema, strongPasswordSchema } from "../auth.validation.js";

export const changePasswordSchema = z.object({
  password: requiredPasswordSchema,
  newPassword: strongPasswordSchema,
});

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
