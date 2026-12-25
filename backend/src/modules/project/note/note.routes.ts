import { Router } from "express";
import { getAllNotes, createNote, updateNote, deleteNote } from "./note.controllers.js";

// Middlewares
import verifyJWT from "../../../middlewares/auth.middlewares.js";

//Validators
import validate from "../../../middlewares/validator.middlewares.js";
import {
  getAllNotesRequestSchema,
  createNoteRequestSchema,
  updateNoteRequestSchema,
  deleteNoteRequestSchema,
} from "@flowmind/shared";

//RBAC Implementation
import validateUserRole from "../../../middlewares/roleBasedAccces.middlewares.js";
import { RoleBasedMapping } from "../../../utils/constants/roleBasedMapping.js";

const noteRouter = Router({ mergeParams: true });

noteRouter
  .route("/")
  .get(
    verifyJWT,
    validate(getAllNotesRequestSchema),
    validateUserRole(RoleBasedMapping.VIEW_NOTES, "Get Notes"),
    getAllNotes,
  )
  .post(
    verifyJWT,
    validate(createNoteRequestSchema),
    validateUserRole(RoleBasedMapping.CREATE_NOTES, "Create Note"),
    createNote,
  );

noteRouter
  .route("/:noteId")
  .put(
    verifyJWT,
    validate(updateNoteRequestSchema),
    validateUserRole(RoleBasedMapping.UPDATE_NOTES, "Update Note"),
    updateNote,
  )
  .delete(
    verifyJWT,
    validate(deleteNoteRequestSchema),
    validateUserRole(RoleBasedMapping.DELETE_NOTES, "Delete Note"),
    deleteNote,
  );

export default noteRouter;
