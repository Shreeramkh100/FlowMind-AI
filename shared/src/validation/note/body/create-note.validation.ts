import { z } from "zod";
import { noteContentSchema } from "../../project/project.validation.js";

export const createNoteSchema = z.strictObject({
  content: noteContentSchema,
});

export type CreateNoteFormValues = z.infer<typeof createNoteSchema>;
