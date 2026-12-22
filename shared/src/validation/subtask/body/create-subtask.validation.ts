import { z } from "zod";
import { taskNameSchema, taskDescriptionSchema, optionalUserIdSchema } from "../../project/project.validation.js";

export const createSubTaskSchema = z.strictObject({
  name: taskNameSchema,
  description: taskDescriptionSchema,
  assignedTo: optionalUserIdSchema,
});

export type CreateSubTaskFormValues = z.infer<typeof createSubTaskSchema>;
