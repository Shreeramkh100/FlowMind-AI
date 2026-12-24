import mongoose from "mongoose";
import Project from "../../models/project.models.js";
import Task from "../../models/task.models.js";
import { calculateStatus } from "../../utils/calculateStatus.utils.js";

const updateProjectStatus = async (projectId: mongoose.Types.ObjectId) => {
  const tasks = await Task.find({ project: projectId }).select("status").lean();

  const statuses = tasks.map((task) => task.status);

  const projectStatus = calculateStatus(statuses);

  await Project.findByIdAndUpdate(projectId, { status: projectStatus });
};

export { updateProjectStatus };
