import { Router } from "express";
import { getProjectMembers, addProjectMember, updateMemberRole, deleteMemberRole } from "./member.controllers.js";

// Middlewares
import verifyJWT from "../../../middlewares/auth.middlewares.js";

//Validators
import validate from "../../../middlewares/validator.middlewares.js";
import {
  projectIdRequestSchema,
  addProjectMemberRequestSchema,
  updateProjectMemberRequestSchema,
  deleteProjectMemberRequestSchema,
} from "@flowmind/shared";

//RBAC Implementation
import validateUserRole from "../../../middlewares/roleBasedAccces.middlewares.js";
import { RoleBasedMapping } from "../../../utils/constants/roleBasedMapping.js";

const projectMemberRouter = Router({ mergeParams: true });

projectMemberRouter
  .route("/")
  .get(verifyJWT, validate(projectIdRequestSchema), getProjectMembers)
  .post(
    verifyJWT,
    validateUserRole(RoleBasedMapping.MANAGE_PROJECT_MEMBERS, "Add project member"),
    validate(addProjectMemberRequestSchema),
    addProjectMember,
  );

projectMemberRouter
  .route("/:userId")
  .put(
    verifyJWT,
    validateUserRole(RoleBasedMapping.MANAGE_PROJECT_MEMBERS, "Update member role"),
    validate(updateProjectMemberRequestSchema),
    updateMemberRole,
  )
  .delete(
    verifyJWT,
    validateUserRole(RoleBasedMapping.MANAGE_PROJECT_MEMBERS, "Remove member"),
    validate(deleteProjectMemberRequestSchema),
    deleteMemberRole,
  );

export default projectMemberRouter;
