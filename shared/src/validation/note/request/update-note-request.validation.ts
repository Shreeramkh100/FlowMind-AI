import { z } from "zod";
import { projectIdSchema, noteIdSchema } from "../../project/project.validation.js";
import { updateNoteSchema } from "../body/update-note.validation.js";

const updateNoteParamsSchema = z.strictObject({
  projectId: projectIdSchema,
  noteId: noteIdSchema,
});

export const updateNoteRequestSchema = {
  body: updateNoteSchema,
  params: updateNoteParamsSchema,
};
