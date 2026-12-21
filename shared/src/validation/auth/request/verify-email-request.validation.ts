import { z } from "zod";
import { tokenSchema } from "../auth.validation.js";

const verifyEmailParamsSchema = z.strictObject({
  verificationToken: tokenSchema,
});

export const verifyEmailRequestSchema = {
  params: verifyEmailParamsSchema,
};
