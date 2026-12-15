import { z } from "zod";
import { tokenSchema } from "../auth.validation.js";

const verifyEmailParamsSchema = z.object({
  verificationToken: tokenSchema,
});

export const verifyEmailRequestSchema = {
  params: verifyEmailParamsSchema,
};
