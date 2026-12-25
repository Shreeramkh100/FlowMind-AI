import { z } from "zod";
import { noteContentSchema } from "../../project/project.validation.js";

export const updateNoteSchema = z.strictObject({
  content: noteContentSchema,
});

export type UpdateNoteFormValues = z.infer<typeof updateNoteSchema>;
