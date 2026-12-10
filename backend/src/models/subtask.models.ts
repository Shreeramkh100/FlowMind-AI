import { Schema, model, Types } from "mongoose";
import { TaskStatusEnum, AvailableTaskStatuses, type TaskStatus } from "../utils/constants.js";

interface Subtask {
  task: Types.ObjectId;
  name: string;
  description: string;
  status: TaskStatus;
  createdBy: Types.ObjectId;
  assignedTo: Types.ObjectId;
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
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

// Enforce uniqueness for the specified field combination
subTaskSchema.index({ task: 1, name: 1 }, { unique: true });

const Subtask = model<Subtask>("Subtask", subTaskSchema);

export default Subtask;
