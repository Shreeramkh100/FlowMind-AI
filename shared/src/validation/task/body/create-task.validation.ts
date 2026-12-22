import { z } from "zod";
import { taskNameSchema, taskDescriptionSchema, optionalUserIdSchema } from "../../project/project.validation.js";

export const createTaskSchema = z.strictObject({
  name: taskNameSchema,
  description: taskDescriptionSchema,
  assignedTo: optionalUserIdSchema,
});

export type CreateTaskFormValues = z.infer<typeof createTaskSchema>;
