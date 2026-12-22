import { Router } from "express";
import { createSubtask, getSubtask, updateSubtask, deleteSubtask } from "./subtask.controllers.js";

// Middlewares
import verifyJWT from "../../../../middlewares/auth.middlewares.js";

//Validators
import validate from "../../../../middlewares/validator.middlewares.js";
import {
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
  .post(
    verifyJWT,
    validateUserRole(RoleBasedMapping.CREATE_SUBTASKS),
    validate(createSubTaskRequestSchema),
    createSubtask,
  );

subtaskRouter
  .route("/:subtaskId")
  .get(
    verifyJWT,
    validateUserRole(RoleBasedMapping.VIEW_SUBTASKS, "Get Subtask"),
    validate(getSubTaskRequestSchema),
    getSubtask,
  )
  .put(
    verifyJWT,
    validateUserRole(RoleBasedMapping.UPDATE_SUBTASKS, "Update Subtask"),
    validate(updateSubTaskRequestSchema),
    updateSubtask,
  )
  .delete(
    verifyJWT,
    validateUserRole(RoleBasedMapping.DELETE_SUBTASKS, "Delete Subtask"),
    validate(deleteSubTaskRequestSchema),
    deleteSubtask,
  );

export default subtaskRouter;
