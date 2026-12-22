import { z } from "zod";
import { projectIdSchema } from "../../project/project.validation.js";
import { createTaskSchema } from "../body/create-task.validation.js";

const createTaskParamsSchema = z.strictObject({
  projectId: projectIdSchema,
});

export const createTaskRequestSchema = {
  body: createTaskSchema,
  params: createTaskParamsSchema,
};
