import { z } from "zod";
import { projectIdSchema } from "../project.validation.js";

const projectIdParamsSchema = z.object({
  projectId: projectIdSchema,
});

export const projectIdRequestSchema = {
  params: projectIdParamsSchema,
};
