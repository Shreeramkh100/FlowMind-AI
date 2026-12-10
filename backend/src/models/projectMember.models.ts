import { Schema, model, Types } from "mongoose";
import { AvailableUserRoles, UserRolesEnum, type UserRole } from "../utils/constants.js";

interface ProjectMember {
  user: Types.ObjectId;
  project: Types.ObjectId;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

const projectMemberSchema = new Schema<ProjectMember>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    project: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    role: {
      type: String,
      enum: AvailableUserRoles,
      default: UserRolesEnum.MEMBER,
      required: true,
    },
  },
  { timestamps: true },
);

// Enforce uniqueness for the specified field combination
projectMemberSchema.index({ user: 1, project: 1 }, { unique: true });

const ProjectMember = model<ProjectMember>("ProjectMember", projectMemberSchema);

export default ProjectMember;
