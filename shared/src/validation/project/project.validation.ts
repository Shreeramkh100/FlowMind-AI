import { z } from "zod";

// Reusable project validation components
export const projectNameSchema = z.string().trim().min(1, "Project name is mandatory");

export const projectDescriptionSchema = z.string().trim().min(1, "Project description is mandatory");

export const projectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, "Invalid project ID");

export const userIdSchema = z.string().regex(/^[a-f\d]{24}$/i, "Invalid member ID");
