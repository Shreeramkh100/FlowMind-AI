import { z } from "zod";
import { projectIdSchema } from "../../project/project.validation.js";
import { addProjectMemberSchema } from "../body/add-project-member.validation.js";

const addProjectMemberParamsSchema = z.strictObject({
  projectId: projectIdSchema,
});

export const addProjectMemberRequestSchema = {
  body: addProjectMemberSchema,
  params: addProjectMemberParamsSchema,
};
