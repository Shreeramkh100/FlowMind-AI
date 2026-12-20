import { z } from "zod";
import { projectIdSchema, userIdSchema } from "../../project.validation.js";
import { updateProjectMemberSchema } from "../common/update-project-member.validation.js";

const updateProjectMemberParamsSchema = z.object({
  projectId: projectIdSchema,
  userId: userIdSchema,
});

export const updateProjectMemberRequestSchema = {
  body: updateProjectMemberSchema,
  params: updateProjectMemberParamsSchema,
};
