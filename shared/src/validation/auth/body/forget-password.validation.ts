import { z } from "zod";

import { emailSchema } from "../auth.validation.js";

export const forgetPasswordSchema = z.strictObject({
  email: emailSchema,
});

export type ForgetPasswordFormValues = z.infer<typeof forgetPasswordSchema>;

export const forgetPasswordBodySchema = {
  body: forgetPasswordSchema,
};
