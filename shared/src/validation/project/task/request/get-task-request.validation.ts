import { z } from "zod";
import { projectIdSchema, taskIdSchema } from "../../project.validation.js";

const getTaskParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  taskId: taskIdSchema,
});

export const getTaskRequestSchema = {
  params: getTaskParamsSchema,
};
