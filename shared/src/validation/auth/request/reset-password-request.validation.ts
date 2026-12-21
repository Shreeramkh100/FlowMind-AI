import { z } from "zod";
import { resetPasswordAPISchema } from "../body/reset-password.validation.js";
import { tokenSchema } from "../auth.validation.js";

const resetPasswordParamsSchema = z.strictObject({
  resetToken: tokenSchema,
});

export const resetPasswordRequestSchema = {
  body: resetPasswordAPISchema,
  params: resetPasswordParamsSchema,
};
