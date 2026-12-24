import { Schema, model, Types } from "mongoose";

interface Note {
  project: Types.ObjectId;
  content: string;
  createdBy: Types.ObjectId;
  updatedBy?: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const noteSchema = new Schema<Note>(
  {
    project: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true },
);

// Optimize fetching project notes sorted by newest first.
noteSchema.index({ project: 1, createdAt: -1 });

const Note = model<Note>("Note", noteSchema);

export default Note;
