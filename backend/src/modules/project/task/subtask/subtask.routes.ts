import { Router } from "express";
import { getAllSubTasks, createSubtask, getSubtask, updateSubtask, deleteSubtask } from "./subtask.controllers.js";

// Middlewares
import verifyJWT from "../../../../middlewares/auth.middlewares.js";
import checkTaskExists from "../../../../middlewares/checkTaskExists.middleware.js";

//Validators
import validate from "../../../../middlewares/validator.middlewares.js";
import {
  getAllSubtasksRequestSchema,
  createSubTaskRequestSchema,
  getSubTaskRequestSchema,
  deleteSubTaskRequestSchema,
  updateSubTaskRequestSchema,
} from "@flowmind/shared";

//RBAC Implementation
import validateUserRole from "../../../../middlewares/roleBasedAccces.middlewares.js";
import { RoleBasedMapping } from "../../../../utils/constants/roleBasedMapping.js";

const subtaskRouter = Router({ mergeParams: true });

subtaskRouter
  .route("/")
  .get(
    verifyJWT,
    validate(getAllSubtasksRequestSchema),
    checkTaskExists,
    validateUserRole(RoleBasedMapping.VIEW_SUBTASKS, "Get Subtasks"),
    getAllSubTasks,
  )
  .post(
    verifyJWT,
    validate(createSubTaskRequestSchema),
    checkTaskExists,
    validateUserRole(RoleBasedMapping.CREATE_SUBTASKS),
    createSubtask,
  );

subtaskRouter
  .route("/:subtaskId")
  .get(
    verifyJWT,
    validate(getSubTaskRequestSchema),
    checkTaskExists,
    validateUserRole(RoleBasedMapping.VIEW_SUBTASKS, "Get Subtask"),
    getSubtask,
  )
  .put(
    verifyJWT,
    validate(updateSubTaskRequestSchema),
    checkTaskExists,
    validateUserRole(RoleBasedMapping.UPDATE_SUBTASKS, "Update Subtask"),
    updateSubtask,
  )
  .delete(
    verifyJWT,
    validate(deleteSubTaskRequestSchema),
    checkTaskExists,
    validateUserRole(RoleBasedMapping.DELETE_SUBTASKS, "Delete Subtask"),
    deleteSubtask,
  );

export default subtaskRouter;
