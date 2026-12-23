import mongoose from "mongoose";
import ProjectMember from "../../../models/projectMember.models.js";
import asyncHandler from "../../../utils/asyncHandler.utils.js";
import ApiResponse from "../../../utils/apiResponse.utils.js";
import ApiError from "../../../utils/apiError.utils.js";
import User from "../../../models/users.models.js";

const getProjectMembers = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const user = req.user;

  if (!user) {
    throw new ApiError(401, "Unauthorized access");
  }

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  const membership = await ProjectMember.exists({
    project: new mongoose.Types.ObjectId(projectId),
    user: user._id,
  });

  if (!membership) {
    throw new ApiError(403, "You are not a member of this project");
  }

  const data = await ProjectMember.aggregate([
    { $match: { project: new mongoose.Types.ObjectId(projectId) } },
    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "userInfo",
      },
    },
    { $unwind: "$userInfo" },
    {
      $project: {
        role: 1,
        project: 1,
        userInfo: {
          _id: 1,
          avatar: 1,
          email: 1,
          fullName: 1,
        },
      },
    },
  ]);

  return res.status(200).json(new ApiResponse(200, "Members of Project fetched successfully", data));
});

const addProjectMember = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const { email, role } = req.body;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);

  const newMemberUserInfo = await User.findOne({ email: email });

  if (!newMemberUserInfo) {
    throw new ApiError(404, "User data not found for adding as Project Member");
  }

  const existingMember = await ProjectMember.exists({
    user: newMemberUserInfo._id,
    project: projectObjectId,
  });

  if (existingMember) {
    throw new ApiError(409, "User is already a member of this project");
  }

  //If no role is sent, Default role will be assigned as "member"
  await ProjectMember.create({
    user: newMemberUserInfo._id,
    project: projectObjectId,
    role: role,
  });

  return res.status(201).json(new ApiResponse(201, "Member added to your project successfully"));
});

const updateMemberRole = asyncHandler(async (req, res) => {
  const { projectId, userId } = req.params;
  const { newRole } = req.body;

  if (typeof projectId !== "string" || typeof userId !== "string") {
    throw new ApiError(400, "Invalid project ID or member ID");
  }

  const member = await ProjectMember.findOne({
    user: new mongoose.Types.ObjectId(userId),
    project: new mongoose.Types.ObjectId(projectId),
  });

  if (!member) {
    throw new ApiError(404, "Member not found or is not part of this project");
  }

  member.role = newRole;
  await member.save();

  return res.status(200).json(new ApiResponse(200, "Member role updated successfully"));
});

const deleteMemberRole = asyncHandler(async (req, res) => {
  const { projectId, userId } = req.params;

  if (typeof projectId !== "string" || typeof userId !== "string") {
    throw new ApiError(400, "Invalid project ID or member ID");
  }

  const member = await ProjectMember.findOneAndDelete({
    user: new mongoose.Types.ObjectId(userId),
    project: new mongoose.Types.ObjectId(projectId),
  });

  if (!member) {
    throw new ApiError(404, "Member not found or is not part of this project");
  }

  return res.status(200).json(new ApiResponse(200, "Member removed from the project successfully"));
});

export { getProjectMembers, addProjectMember, updateMemberRole, deleteMemberRole };
