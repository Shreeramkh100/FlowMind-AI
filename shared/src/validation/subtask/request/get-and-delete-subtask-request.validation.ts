import { z } from "zod";
import { projectIdSchema, subtaskIdSchema, taskIdSchema } from "../../project/project.validation.js";

const subTaskParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  taskId: taskIdSchema,
  subtaskId: subtaskIdSchema,
});

export const getSubTaskRequestSchema = {
  params: subTaskParamsSchema,
};

export const deleteSubTaskRequestSchema = {
  params: subTaskParamsSchema,
};
