import { Schema, model, Types } from "mongoose";
import { StatusEnum, AvailableStatuses, type Status } from "@flowmind/shared";

interface Project {
  name: string;
  description: string;
  status: Status;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<Project>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: AvailableStatuses,
      default: StatusEnum.TODO,
      required: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

// Enforce uniqueness for the specified field combination
projectSchema.index({ name: 1, createdBy: 1 }, { unique: true });

const Project = model<Project>("Project", projectSchema);

export default Project;
