import { z } from "zod";
import { projectIdSchema } from "../project.validation.js";

const projectIdParamsSchema = z.strictObject({
  projectId: projectIdSchema,
});

export const projectIdRequestSchema = {
  params: projectIdParamsSchema,
};
