import { z } from "zod";
import { projectIdSchema, userIdSchema } from "../../project/project.validation.js";
import { updateProjectMemberSchema } from "../body/update-project-member.validation.js";

const updateProjectMemberParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  userId: userIdSchema,
});

export const updateProjectMemberRequestSchema = {
  body: updateProjectMemberSchema,
  params: updateProjectMemberParamsSchema,
};
