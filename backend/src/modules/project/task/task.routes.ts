import { Router } from "express";
import { getAllTasks, createTask, getTask, updateTask, deleteTaskandSubtasks } from "./task.controllers.js";

// Middlewares
import verifyJWT from "../../../middlewares/auth.middlewares.js";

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
    validateUserRole(RoleBasedMapping.CREATE_TASKS, "Create Tasks"),
    validate(createTaskRequestSchema),
    createTask,
  );

taskRouter
  .route("/:taskId")
  .get(verifyJWT, validateUserRole(RoleBasedMapping.VIEW_TASKS, "Get Task"), validate(getTaskRequestSchema), getTask)
  .put(
    verifyJWT,
    validateUserRole(RoleBasedMapping.UPDATE_TASKS, "Update Task"),
    validate(updateTaskRequestSchema),
    updateTask,
  )
  .delete(
    verifyJWT,
    validateUserRole(RoleBasedMapping.DELETE_TASKS, "Delete Task"),
    validate(deleteTaskRequestSchema),
    deleteTaskandSubtasks,
  );

// Project subtask routes
taskRouter.use("/:taskId/subtasks", subtaskRouter);

export default taskRouter;
