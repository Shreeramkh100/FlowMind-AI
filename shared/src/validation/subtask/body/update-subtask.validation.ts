import { z } from "zod";
import { subtaskNameSchema, subtaskDescriptionSchema, optionalUserIdSchema } from "../../project/project.validation.js";
import { TaskStatusEnum } from "../../../constant/taskStatus.constant.js";

export const updateSubTaskSchema = z
  .strictObject({
    name: subtaskNameSchema.optional(),
    description: subtaskDescriptionSchema.optional(),
    status: z.enum(TaskStatusEnum).optional(),
    assignedTo: optionalUserIdSchema,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided to update the subtask",
  });

export type UpdateSubTaskFormValues = z.infer<typeof updateSubTaskSchema>;
