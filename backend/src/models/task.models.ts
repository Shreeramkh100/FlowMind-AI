import { Schema, model, Types } from "mongoose";
import { TaskStatusEnum, AvailableTaskStatuses, type TaskStatus } from "@flowmind/shared";

// Define attachment structure
interface TaskAttachment {
  url?: string;
  mimeType?: string;
  size?: number;
}

// Define Task document structure
interface Task {
  project: Types.ObjectId;
  name: string;
  description: string;
  status: TaskStatus;
  createdBy: Types.ObjectId;
  assignedTo: Types.ObjectId | null;
  assignedBy: Types.ObjectId | null;
  attachment: TaskAttachment[];
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<Task>(
  {
    project: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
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
      enum: AvailableTaskStatuses,
      default: TaskStatusEnum.TODO,
      required: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    assignedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    attachment: {
      type: [
        {
          url: {
            type: String,
          },
          mimeType: {
            type: String,
          },
          size: {
            type: Number,
          },
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
);

// Enforce uniqueness for the specified field combination
taskSchema.index({ project: 1, name: 1 }, { unique: true });

const Task = model<Task>("Task", taskSchema);

export default Task;
