import mongoose from "mongoose";
import asyncHandler from "../../../utils/asyncHandler.utils.js";
import ApiResponse from "../../../utils/apiResponse.utils.js";
import ApiError from "../../../utils/apiError.utils.js";
import Note from "../../../models/note.models.js";

const getAllNotes = asyncHandler(async (req, res) => {
  const { projectId } = req.params;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);

  const data = await Note.find({
    project: projectObjectId,
  })
    .select("-project -__v")
    .sort({ createdAt: -1 })
    .lean();

  return res
    .status(200)
    .json(new ApiResponse(200, data.length === 0 ? "No notes found" : "Notes fetched successfully", data));
});

const createNote = asyncHandler(async (req, res) => {
  const user = req.user;
  const { content } = req.body;
  const { projectId } = req.params;

  if (!user) {
    throw new ApiError(401, "Unauthorized access");
  }

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);

  await Note.create({
    project: projectObjectId,
    content: content,
    createdBy: user._id,
  });

  return res.status(201).json(new ApiResponse(201, "Note created successfully"));
});

const updateNote = asyncHandler(async (req, res) => {
  const user = req.user;
  const { content } = req.body;
  const { projectId, noteId } = req.params;

  if (!user) {
    throw new ApiError(401, "Unauthorized access");
  }

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  if (typeof noteId !== "string") {
    throw new ApiError(400, "Invalid note ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
  const noteObjectId = new mongoose.Types.ObjectId(noteId);

  // Update the note
  const updatedNote = await Note.updateOne(
    { _id: noteObjectId, project: projectObjectId },
    { $set: { content: content.trim(), updatedBy: user._id } },
    { runValidators: true },
  );

  if (updatedNote.matchedCount === 0) {
    throw new ApiError(404, "Note not found");
  }

  return res.status(200).json(new ApiResponse(200, "Note updated successfully"));
});

const deleteNote = asyncHandler(async (req, res) => {
  const { projectId, noteId } = req.params;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  if (typeof noteId !== "string") {
    throw new ApiError(400, "Invalid note ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
  const noteObjectId = new mongoose.Types.ObjectId(noteId);

  // Delete the note
  const deletedNote = await Note.deleteOne({
    _id: noteObjectId,
    project: projectObjectId,
  });

  if (deletedNote.deletedCount === 0) {
    throw new ApiError(404, "Note not found");
  }

  return res.status(200).json(new ApiResponse(200, "Note deleted successfully"));
});

export { getAllNotes, createNote, updateNote, deleteNote };
