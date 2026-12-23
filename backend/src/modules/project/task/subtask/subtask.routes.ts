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
    validateUserRole(RoleBasedMapping.VIEW_SUBTASKS, "Get Subtasks"),
    validate(getAllSubtasksRequestSchema),
    checkTaskExists,
    getAllSubTasks,
  )
  .post(
    verifyJWT,
    validateUserRole(RoleBasedMapping.CREATE_SUBTASKS),
    validate(createSubTaskRequestSchema),
    checkTaskExists,
    createSubtask,
  );

subtaskRouter
  .route("/:subtaskId")
  .get(
    verifyJWT,
    validateUserRole(RoleBasedMapping.VIEW_SUBTASKS, "Get Subtask"),
    validate(getSubTaskRequestSchema),
    checkTaskExists,
    getSubtask,
  )
  .put(
    verifyJWT,
    validateUserRole(RoleBasedMapping.UPDATE_SUBTASKS, "Update Subtask"),
    validate(updateSubTaskRequestSchema),
    checkTaskExists,
    updateSubtask,
  )
  .delete(
    verifyJWT,
    validateUserRole(RoleBasedMapping.DELETE_SUBTASKS, "Delete Subtask"),
    validate(deleteSubTaskRequestSchema),
    checkTaskExists,
    deleteSubtask,
  );

export default subtaskRouter;
