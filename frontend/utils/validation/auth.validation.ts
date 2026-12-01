import * as z from "zod";

export const passwordCondition = {
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
};

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is mandatory")
  .pipe(z.email("Enter a valid email address"));

export const passwordSchema = z
  .string()
  .min(1, "Password is mandatory")
  .min(
    passwordCondition.minLength,
    `Password must have at least ${passwordCondition.minLength} characters`
  )
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[^a-zA-Z0-9\s]/, "Password must contain at least one symbol")
  .regex(/^\S+$/, "Password must not contain spaces");

export const confirmPasswordSchema = z
  .string()
  .min(1, "Confirm password is mandatory");

export const userNameSchema = z
  .string()
  .trim()
  .min(1, "Username is mandatory")
  .min(5, "Username must have at least 5 characters");

export const fullNameSchema = z
  .string()
  .trim()
  .min(1, "Full name is mandatory");


//Login Validation 
export const loginEmailSchema = z
  .string()
  .trim()
  .min(1, "Email is mandatory")
  .pipe(z.email("Enter a valid email address"));

export const loginPasswordSchema = z
  .string()
  .min(1, "Password is mandatory");