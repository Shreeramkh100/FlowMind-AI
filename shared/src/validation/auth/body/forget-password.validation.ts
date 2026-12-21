import { z } from "zod";

import { emailSchema } from "../auth.validation.js";

export const forgetPasswordSchema = z.object({
  email: emailSchema,
});

export type ForgetPasswordFormValues = z.infer<typeof forgetPasswordSchema>;
