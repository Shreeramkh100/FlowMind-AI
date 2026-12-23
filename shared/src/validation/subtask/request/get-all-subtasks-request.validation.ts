import { z } from "zod";
import { projectIdSchema, taskIdSchema } from "../../project/project.validation.js";

const getAllSubtasksParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  taskId: taskIdSchema,
});

export const getAllSubtasksRequestSchema = {
  params: getAllSubtasksParamsSchema,
};
