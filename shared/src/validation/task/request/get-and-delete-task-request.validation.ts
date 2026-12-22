import { z } from "zod";
import { projectIdSchema, taskIdSchema } from "../../project/project.validation.js";

const taskParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  taskId: taskIdSchema,
});

export const getTaskRequestSchema = {
  params: taskParamsSchema,
};

export const deleteTaskRequestSchema = {
  params: taskParamsSchema,
};
