import { z } from "zod";
import { projectIdSchema } from "../../project.validation.js";
import { addProjectMemberSchema } from "../common/add-project-member.validation.js";

const addProjectMemberParamsSchema = z.object({
  projectId: projectIdSchema,
});

export const addProjectMemberRequestSchema = {
  body: addProjectMemberSchema,
  params: addProjectMemberParamsSchema,
};
