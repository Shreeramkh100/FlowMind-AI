import { z } from "zod";

export const AUTH_RULES = {
  password: {
    minLength: 8,
    maxLength: 20,
  },
  userName: {
    minLength: 5,
    maxLength: 15,
  },
  fullName: {
    minLength: 5,
    maxLength: 25,
  },
  passwordRegex: {
    lowercase: /[a-z]/,
    uppercase: /[A-Z]/,
    number: /[0-9]/,
    symbol: /[^a-zA-Z0-9\s]/,
    noWhitespace: /^\S+$/,
  },
};

// Email validation
export const emailSchema = z.string().trim().min(1, "Email is mandatory").pipe(z.email("Email is invalid"));

// Strong password validation (Registration / New password)
export const strongPasswordSchema = z
  .string()
  .trim()
  .min(1, "Password is mandatory")
  .min(
    AUTH_RULES.password.minLength,
    `Password must be between ${AUTH_RULES.password.minLength} and ${AUTH_RULES.password.maxLength} characters`,
  )
  .max(
    AUTH_RULES.password.maxLength,
    `Password must be between ${AUTH_RULES.password.minLength} and ${AUTH_RULES.password.maxLength} characters`,
  )
  .regex(AUTH_RULES.passwordRegex.lowercase, "Password must contain at least one lowercase letter")
  .regex(AUTH_RULES.passwordRegex.uppercase, "Password must contain at least one uppercase letter")
  .regex(AUTH_RULES.passwordRegex.number, "Password must contain at least one number")
  .regex(AUTH_RULES.passwordRegex.symbol, "Password must contain at least one symbol")
  .regex(AUTH_RULES.passwordRegex.noWhitespace, "Password must not contain spaces");

// Confirm password
export const confirmPasswordSchema = z.string().trim().min(1, "Confirm password is mandatory");

export const requiredPasswordSchema = z.string().trim().min(1, "Password is mandatory");

// Username validation
export const userNameSchema = z
  .string()
  .trim()
  .min(1, "Username is mandatory")
  .min(
    AUTH_RULES.userName.minLength,
    `Username must be between ${AUTH_RULES.userName.minLength} and ${AUTH_RULES.userName.maxLength} characters`,
  )
  .max(
    AUTH_RULES.userName.maxLength,
    `Username must be between ${AUTH_RULES.userName.minLength} and ${AUTH_RULES.userName.maxLength} characters`,
  );

// Full name validation
export const fullNameSchema = z
  .string()
  .trim()
  .min(1, "Full name is mandatory")
  .min(
    AUTH_RULES.fullName.minLength,
    `Full name must be between ${AUTH_RULES.fullName.minLength} and ${AUTH_RULES.fullName.maxLength} characters`,
  )
  .max(
    AUTH_RULES.fullName.maxLength,
    `Full name must be between ${AUTH_RULES.fullName.minLength} and ${AUTH_RULES.fullName.maxLength} characters`,
  );

export const tokenSchema = z.string().regex(/^[a-f\d]{40}$/i, "Invalid or malformed token");
