import { z } from "zod";
import { projectIdSchema, taskIdSchema } from "../../project/project.validation.js";
import { updateTaskSchema } from "../body/update-task.validation.js";

const updateTaskParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  taskId: taskIdSchema,
});

export const updateTaskRequestSchema = {
  body: updateTaskSchema,
  params: updateTaskParamsSchema,
};
