import { z } from "zod";
import mongoose from "mongoose";
import { PROJECT_RULES } from "./project.config.js";

const { project, task, subtask } = PROJECT_RULES;

// Reusable project validation components
export const projectNameSchema = z
  .string()
  .trim()
  .min(project.name.minLength, `Project name must be at least ${project.name.minLength} characters`)
  .max(project.name.maxLength, `Project name cannot exceed ${project.name.maxLength} characters`);

export const projectDescriptionSchema = z
  .string()
  .trim()
  .min(
    project.description.minLength,
    `Project description must be at least ${project.description.minLength} characters`,
  )
  .max(project.description.maxLength, `Project description cannot exceed ${project.description.maxLength} characters`);

// Reusable task validation components
export const taskNameSchema = z
  .string()
  .trim()
  .min(task.name.minLength, `Task name must be at least ${task.name.minLength} characters`)
  .max(task.name.maxLength, `Task name cannot exceed ${task.name.maxLength} characters`);

export const taskDescriptionSchema = z
  .string()
  .trim()
  .min(task.description.minLength, `Task description must be at least ${task.description.minLength} characters`)
  .max(task.description.maxLength, `Task description cannot exceed ${task.description.maxLength} characters`);

// Reusable subtask validation components
export const subtaskNameSchema = z
  .string()
  .trim()
  .min(subtask.name.minLength, `Subtask name must be at least ${subtask.name.minLength} characters`)
  .max(subtask.name.maxLength, `Subtask name cannot exceed ${subtask.name.maxLength} characters`);

export const subtaskDescriptionSchema = z
  .string()
  .trim()
  .min(
    subtask.description.minLength,
    `Subtask description must be at least ${subtask.description.minLength} characters`,
  )
  .max(subtask.description.maxLength, `Subtask description cannot exceed ${subtask.description.maxLength} characters`);

// Reusable ID validators
export const projectIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, "Invalid project ID")
  .transform((id) => new mongoose.Types.ObjectId(id));

export const userIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, "Invalid member ID")
  .transform((id) => new mongoose.Types.ObjectId(id));

export const taskIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, "Invalid task ID")
  .transform((id) => new mongoose.Types.ObjectId(id));

export const subtaskIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, "Invalid subtask ID")
  .transform((id) => new mongoose.Types.ObjectId(id));
