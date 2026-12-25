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
    validateUserRole(RoleBasedMapping.VIEW_NOTES, "Get Notes"),
    validate(getAllNotesRequestSchema),
    getAllNotes,
  )
  .post(
    verifyJWT,
    validateUserRole(RoleBasedMapping.CREATE_NOTES, "Create Note"),
    validate(createNoteRequestSchema),
    createNote,
  );

noteRouter
  .route("/:noteId")
  .put(
    verifyJWT,
    validateUserRole(RoleBasedMapping.UPDATE_NOTES, "Update Note"),
    validate(updateNoteRequestSchema),
    updateNote,
  )
  .delete(
    verifyJWT,
    validateUserRole(RoleBasedMapping.DELETE_NOTES, "Delete Note"),
    validate(deleteNoteRequestSchema),
    deleteNote,
  );

export default noteRouter;
