import { Router } from "express";
import {
  listAllProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject,
  getProjectMembers,
  addProjectMember,
  updateMemberRole,
  deleteMemberRole,
} from "./project.controllers.js";

// Middlewares
import verifyJWT from "../../middlewares/auth.middlewares.js";

//Validators
import validate from "../../middlewares/validator.middlewares.js";
import {
  createProjectSchema,
  projectIdRequestSchema,
  addProjectMemberRequestSchema,
  updateProjectMemberRequestSchema,
  deleteProjectMemberRequestSchema,
} from "@flowmind/shared";

//RBAC Implementation
import validateUserRole from "../../middlewares/roleBasedAccces.middlewares.js";
import { RoleBasedMapping } from "../../utils/constants/roleBasedMapping.js";

const projectRouter = Router();

projectRouter.route("").get(verifyJWT, listAllProjects);

projectRouter.route("").post(verifyJWT, validate(createProjectSchema), createProject);

projectRouter
  .route("/:projectId")
  .get(
    verifyJWT,
    validate(projectIdRequestSchema),
    validateUserRole(RoleBasedMapping.VIEW_PROJECT, "Get project details"),
    getProject,
  )
  .put(
    verifyJWT,
    validate(projectIdRequestSchema),
    validateUserRole(RoleBasedMapping.UPDATE_PROJECT, "Update project"),
    updateProject,
  )
  .delete(
    verifyJWT,
    validate(projectIdRequestSchema),
    validateUserRole(RoleBasedMapping.DELETE_PROJECT, "Delete project"),
    deleteProject,
  );

projectRouter
  .route("/:projectId/members")
  .get(verifyJWT, validate(projectIdRequestSchema), getProjectMembers)
  .post(
    verifyJWT,
    validate(addProjectMemberRequestSchema),
    validateUserRole(RoleBasedMapping.MANAGE_PROJECT_MEMBERS, "Add project member"),
    addProjectMember,
  );

projectRouter
  .route("/:projectId/members/:userId")
  .put(
    verifyJWT,
    validate(updateProjectMemberRequestSchema),
    validateUserRole(RoleBasedMapping.MANAGE_PROJECT_MEMBERS, "Update member role"),
    updateMemberRole,
  )
  .delete(
    verifyJWT,
    validate(deleteProjectMemberRequestSchema),
    validateUserRole(RoleBasedMapping.MANAGE_PROJECT_MEMBERS, "Remove member"),
    deleteMemberRole,
  );

export default projectRouter;
