import mongoose from "mongoose";
import Project from "../../models/project.models.js";
import Task from "../../models/task.models.js";
import { calculateStatus } from "../../utils/calculateStatus.utils.js";

const updateProjectStatus = async (projectId: string) => {
  const projectObjectId = new mongoose.Types.ObjectId(projectId);

  const tasks = await Task.find({ project: projectObjectId }).select("status").lean();

  const statuses = tasks.map((task) => task.status);

  const projectStatus = calculateStatus(statuses);

  await Project.findByIdAndUpdate(projectObjectId, { status: projectStatus });
};

export { updateProjectStatus };
