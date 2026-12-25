import { z } from "zod";
import { projectIdSchema, noteIdSchema } from "../../project/project.validation.js";

const deleteNoteParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  noteId: noteIdSchema,
});

export const deleteNoteRequestSchema = {
  params: deleteNoteParamsSchema,
};
