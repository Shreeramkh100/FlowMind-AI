import { z } from "zod";
import { strongPasswordSchema, confirmPasswordSchema } from "../auth.validation.js";

// API
export const resetPasswordAPISchema = z.strictObject({
  password: strongPasswordSchema,
});

// UI
export const resetPasswordUISchema = resetPasswordAPISchema
  .extend({
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ResetPasswordFormValues = z.infer<typeof resetPasswordAPISchema>;

export type ResetPasswordUIFormValues = z.infer<typeof resetPasswordUISchema>;
