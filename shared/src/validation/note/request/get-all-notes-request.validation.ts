import { z } from "zod";
import { projectIdSchema } from "../../project/project.validation.js";

const getAllNotesParamsSchema = z.strictObject({
  projectId: projectIdSchema,
});

export const getAllNotesRequestSchema = {
  params: getAllNotesParamsSchema,
};
