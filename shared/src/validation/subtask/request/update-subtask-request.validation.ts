import { z } from "zod";
import { projectIdSchema, subtaskIdSchema, taskIdSchema } from "../../project/project.validation.js";
import { updateSubTaskSchema } from "../body/update-subtask.validation.js";

const updateSubTaskParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  taskId: taskIdSchema,
  subtaskId: subtaskIdSchema,
});

export const updateSubTaskRequestSchema = {
  body: updateSubTaskSchema,
  params: updateSubTaskParamsSchema,
};
