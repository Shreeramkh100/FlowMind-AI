import { Schema, model, Types } from "mongoose";
import { TaskStatusEnum, AvailableTaskStatuses, type TaskStatus } from "@flowmind/shared";

interface Subtask {
  task: Types.ObjectId;
  name: string;
  description: string;
  status: TaskStatus;
  createdBy: Types.ObjectId;
  assignedTo: Types.ObjectId | null;
  assignedBy: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const subTaskSchema = new Schema<Subtask>(
  {
    task: {
      type: Schema.Types.ObjectId,
      ref: "Task",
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
  },
  { timestamps: true },
);

// Enforce uniqueness for the specified field combination
subTaskSchema.index({ task: 1, name: 1 }, { unique: true });

const Subtask = model<Subtask>("Subtask", subTaskSchema);

export default Subtask;
