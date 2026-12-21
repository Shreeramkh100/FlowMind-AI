import { z } from "zod";
import { projectIdSchema } from "../../project.validation.js";

const getAllTasksParamsSchema = z.strictObject({
  projectId: projectIdSchema,
});

export const getAllTasksRequestSchema = {
  params: getAllTasksParamsSchema,
};
