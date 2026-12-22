import { z } from "zod";
import { taskNameSchema, taskDescriptionSchema, optionalUserIdSchema } from "../../project/project.validation.js";
import { TaskStatusEnum } from "../../../constant/taskStatus.constant.js";

export const updateTaskSchema = z
  .strictObject({
    name: taskNameSchema.optional(),
    description: taskDescriptionSchema.optional(),
    status: z.enum(TaskStatusEnum).optional(),
    assignedTo: optionalUserIdSchema,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided to update the task",
  });

export type UpdateTaskFormValues = z.infer<typeof updateTaskSchema>;
