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
    validate(getAllTasksRequestSchema),
    validateUserRole(RoleBasedMapping.VIEW_TASKS, "Get Tasks"),
    getAllTasks,
  )
  .post(
    verifyJWT,
    validate(createTaskRequestSchema),
    validateUserRole(RoleBasedMapping.CREATE_TASKS, "Create Task"),
    createTask,
  );

taskRouter
  .route("/:taskId")
  .get(
    verifyJWT,
    validate(getTaskRequestSchema),
    checkTaskExists,
    validateUserRole(RoleBasedMapping.VIEW_TASKS, "Get Task"),
    getTask,
  )
  .put(
    verifyJWT,
    validate(updateTaskRequestSchema),
    checkTaskExists,
    validateUserRole(RoleBasedMapping.UPDATE_TASKS, "Update Task"),
    updateTask,
  )
  .delete(
    verifyJWT,
    validate(deleteTaskRequestSchema),
    checkTaskExists,
    validateUserRole(RoleBasedMapping.DELETE_TASKS, "Delete Task"),
    deleteTaskSubtasks,
  );

// Project subtask routes
taskRouter.use("/:taskId/subtasks", subtaskRouter);

export default taskRouter;
