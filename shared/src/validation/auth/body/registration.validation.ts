import { z } from "zod";

import { fullNameSchema, emailSchema, userNameSchema, strongPasswordSchema } from "../auth.validation.js";

export const registrationSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  userName: userNameSchema,
  password: strongPasswordSchema,
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
