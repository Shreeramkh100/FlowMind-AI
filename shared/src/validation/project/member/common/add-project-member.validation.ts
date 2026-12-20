import { z } from "zod";
import { emailSchema } from "../../../auth/auth.validation.js";
import { userRoleSchema } from "../../../../constant/userRoles.constant.js";

export const addProjectMemberSchema = z.object({
  email: emailSchema,
  role: userRoleSchema.optional(),
});

export type AddProjectMemberFormValues = z.infer<typeof addProjectMemberSchema>;
