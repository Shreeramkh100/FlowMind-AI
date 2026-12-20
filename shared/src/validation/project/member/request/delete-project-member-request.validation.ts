import { z } from "zod";
import { projectIdSchema, userIdSchema } from "../../project.validation.js";

const deleteProjectMemberParamsSchema = z.object({
  projectId: projectIdSchema,
  userId: userIdSchema,
});

export const deleteProjectMemberRequestSchema = {
  params: deleteProjectMemberParamsSchema,
};
