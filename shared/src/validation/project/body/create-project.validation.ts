import { z } from "zod";
import { projectNameSchema, projectDescriptionSchema } from "../project.validation.js";

export const createProjectSchema = z.strictObject({
  name: projectNameSchema,
  description: projectDescriptionSchema,
});

export type CreateProjectFormValues = z.infer<typeof createProjectSchema>;

export const createProjectBodySchema = {
  body: createProjectSchema,
};
