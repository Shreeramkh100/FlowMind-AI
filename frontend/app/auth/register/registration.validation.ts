import * as z from "zod";
import { fullNameSchema, emailSchema, userNameSchema, passwordSchema } from "@/utils/validation/auth.validation";

export const registrationSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  userName: userNameSchema,
  password: passwordSchema,
});

export type RegistrationFormValues = z.infer<
  typeof registrationSchema
>;