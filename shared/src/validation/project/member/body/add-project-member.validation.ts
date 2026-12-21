import { z } from "zod";
import { emailSchema } from "../../../auth/auth.validation.js";
import { userRoleSchema } from "../../../../constant/userRoles.constant.js";

export const addProjectMemberSchema = z.strictObject({
  email: emailSchema,
  role: userRoleSchema.optional(),
});

export type AddProjectMemberFormValues = z.infer<typeof addProjectMemberSchema>;
