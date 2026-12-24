import { Router } from "express";
import { getAllTasks, createTask, getTask, updateTask, deleteTaskSubtasks } from "./task.controllers.js";

// Middlewares
import verifyJWT from "../../../middlewares/auth.middlewares.js";
import checkTaskExists from "../../../middlewares/checkTaskExists.middleware.js";

//Validators
import validate from "../../../middlewares/validator.middlewares.js";
import {
  getAllTasksRequestSchema,
  createTaskRequestSchema,
  getTaskRequestSchema,
  updateTaskRequestSchema,
  deleteTaskRequestSchema,
} from "@flowmind/shared";

//RBAC Implementation
import validateUserRole from "../../../middlewares/roleBasedAccces.middlewares.js";
import { RoleBasedMapping } from "../../../utils/constants/roleBasedMapping.js";

import subtaskRouter from "./subtask/subtask.routes.js";

const taskRouter = Router({ mergeParams: true });

taskRouter
  .route("/")
  .get(
    verifyJWT,
    validateUserRole(RoleBasedMapping.VIEW_TASKS, "Get Tasks"),
    validate(getAllTasksRequestSchema),
    getAllTasks,
  )
  .post(
    verifyJWT,
    validateUserRole(RoleBasedMapping.CREATE_TASKS, "Create Task"),
    validate(createTaskRequestSchema),
    createTask,
  );

taskRouter
  .route("/:taskId")
  .get(
    verifyJWT,
    validateUserRole(RoleBasedMapping.VIEW_TASKS, "Get Task"),
    validate(getTaskRequestSchema),
    checkTaskExists,
    getTask,
  )
  .put(
    verifyJWT,
    validateUserRole(RoleBasedMapping.UPDATE_TASKS, "Update Task"),
    validate(updateTaskRequestSchema),
    checkTaskExists,
    updateTask,
  )
  .delete(
    verifyJWT,
    validateUserRole(RoleBasedMapping.DELETE_TASKS, "Delete Task"),
    validate(deleteTaskRequestSchema),
    checkTaskExists,
    deleteTaskSubtasks,
  );

// Project subtask routes
taskRouter.use("/:taskId/subtasks", subtaskRouter);

export default taskRouter;
