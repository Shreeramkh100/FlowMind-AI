import { z } from "zod";
import { projectIdSchema, taskIdSchema } from "../../project/project.validation.js";
import { createSubTaskSchema } from "../body/create-subtask.validation.js";

const createSubTaskParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  taskId: taskIdSchema,
});

export const createSubTaskRequestSchema = {
  body: createSubTaskSchema,
  params: createSubTaskParamsSchema,
};
