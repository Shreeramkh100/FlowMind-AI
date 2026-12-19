import { Router } from "express";
import { listAllProjects, createProject, getProject, updateProject, deleteProject } from "./project.controllers.js";

// Middlewares
import verifyJWT from "../../middlewares/auth.middlewares.js";

//Validators
import validate from "../../middlewares/validator.middlewares.js";
import { createProjectSchema, projectIdRequestSchema } from "@flowmind/shared";

//RBAC Implementation
import validateUserRole from "../../middlewares/roleBasedAccces.middlewares.js";
import { RoleBasedMapping } from "../../utils/constants/roleBasedMapping.js";

import projectMemberRouter from "./member/member.routes.js";
import taskRouter from "./task/task.routes.js";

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

// Project member routes
projectRouter.use("/:projectId/members", projectMemberRouter);

// Project member routes
projectRouter.use("/:projectId/tasks", taskRouter);

export default projectRouter;
