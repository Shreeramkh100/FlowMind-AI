import { z } from "zod";

import { fullNameSchema, emailSchema, userNameSchema, strongPasswordSchema } from "../auth.validation.js";

export const registrationSchema = z.strictObject({
  fullName: fullNameSchema,
  email: emailSchema,
  userName: userNameSchema,
  password: strongPasswordSchema,
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;

export const registrationBodySchema = {
  body: registrationSchema,
};
