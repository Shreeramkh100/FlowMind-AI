import mongoose from "mongoose";
import asyncHandler from "../utils/asyncHandler.utils.js";
import Project from "../models/project.models.js";
import ProjectMember from "../models/projectMember.models.js";
import ApiError from "../utils/apiError.utils.js";
import { type UserRole } from "@flowmind/shared";

const validateUserRole = (roles: UserRole[] = [], message = "perform this action") =>
  asyncHandler(async (req, res, next) => {
    const user = req.user;
    const { projectId } = req.params;

    if (!user) {
      throw new ApiError(401, "Unauthorized access");
    }

    if (typeof projectId !== "string" || !mongoose.isValidObjectId(projectId)) {
      throw new ApiError(400, "Invalid project ID");
    }

    const projectObjectId = new mongoose.Types.ObjectId(projectId);

    // Check whether the project exists
    const project = await Project.exists({ _id: projectObjectId });

    if (!project) {
      throw new ApiError(404, "Project not found");
    }

    // Check whether the user is a member of the project
    const projectMember = await ProjectMember.findOne({
      user: user._id,
      project: projectObjectId,
    })
      .select("role")
      .lean();

    if (!projectMember) {
      throw new ApiError(404, "Project not found or you do not have access to it");
    }

    const hasPermission = roles.includes(projectMember.role);

    if (!hasPermission) {
      throw new ApiError(
        403,
        `You do not have permission to ${message} in this project. Contact your project admin for assistance`,
      );
    }

    req.projectRole = projectMember.role;

    return next();
  });

export default validateUserRole;
