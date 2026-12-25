import { z } from "zod";
import { projectIdSchema } from "../../project/project.validation.js";
import { createNoteSchema } from "../body/create-note.validation.js";

const createNoteParamsSchema = z.strictObject({
  projectId: projectIdSchema,
});

export const createNoteRequestSchema = {
  body: createNoteSchema,
  params: createNoteParamsSchema,
};
