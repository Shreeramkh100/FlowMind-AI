import { z } from "zod";
import { userRoleSchema } from "../../../../constant/userRoles.constant.js";

export const updateProjectMemberSchema = z.strictObject({
  newRole: userRoleSchema,
});

export type UpdateProjectMemberFormValues = z.infer<typeof updateProjectMemberSchema>;
