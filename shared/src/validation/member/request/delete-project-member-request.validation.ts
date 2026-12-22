import { z } from "zod";
import { projectIdSchema, userIdSchema } from "../../project/project.validation.js";

const deleteProjectMemberParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  userId: userIdSchema,
});

export const deleteProjectMemberRequestSchema = {
  params: deleteProjectMemberParamsSchema,
};
