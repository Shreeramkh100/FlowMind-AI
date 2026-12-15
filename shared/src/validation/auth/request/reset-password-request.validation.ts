import { z } from "zod";
import { resetPasswordAPISchema } from "../common/reset-password.validation.js";
import { tokenSchema } from "../auth.validation.js";

const resetPasswordParamsSchema = z.object({
  resetToken: tokenSchema,
});

export const resetPasswordRequestSchema = {
  body: resetPasswordAPISchema,
  params: resetPasswordParamsSchema,
};
