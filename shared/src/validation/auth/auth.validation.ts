import { z } from "zod";
import { AUTH_RULES } from "./auth.config.js";

const { password, userName, fullName, passwordRegex } = AUTH_RULES;

// Email validation
export const emailSchema = z.string().trim().min(1, "Email is mandatory").pipe(z.email("Email is invalid"));

// Strong password validation (Registration / New password)
export const strongPasswordSchema = z
  .string()
  .min(password.minLength, `Password must be at least ${password.minLength} characters`)
  .max(password.maxLength, `Password cannot exceed ${password.maxLength} characters`)
  .regex(passwordRegex.lowercase, "Password must contain at least one lowercase letter")
  .regex(passwordRegex.uppercase, "Password must contain at least one uppercase letter")
  .regex(passwordRegex.number, "Password must contain at least one number")
  .regex(passwordRegex.symbol, "Password must contain at least one symbol")
  .regex(passwordRegex.noWhitespace, "Password must not contain spaces");

// Confirm password
export const confirmPasswordSchema = z.string().min(1, "Confirm password is mandatory");

export const requiredPasswordSchema = z.string().min(1, "Password is mandatory");

// Username validation
export const userNameSchema = z
  .string()
  .trim()
  .min(userName.minLength, `Username must be at least ${userName.minLength} characters`)
  .max(userName.maxLength, `Username cannot exceed ${userName.maxLength} characters`)
  .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores");

// Full name validation
export const fullNameSchema = z
  .string()
  .trim()
  .min(fullName.minLength, `Full name must be at least ${fullName.minLength} characters`)
  .max(fullName.maxLength, `Full name cannot exceed ${fullName.maxLength} characters`)
  .regex(/^[\p{L}]+(?:[ '-][\p{L}]+)*$/u, "Full name contains invalid characters");

export const tokenSchema = z.string().regex(/^[a-f\d]{40}$/i, "Invalid or malformed token");
