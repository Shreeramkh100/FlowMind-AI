import { body } from "express-validator";
import type { ValidationChain } from "express-validator";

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

const emailValidation = (field = "email", label = "Email"): ValidationChain =>
  body(field)
    .trim()
    .notEmpty()
    .withMessage(`${label} is mandatory`)
    .bail()
    .isEmail()
    .withMessage(`${label} is invalid`);

const fullNameValidation = (field = "fullName", label = "Full name"): ValidationChain =>
  body(field)
    .trim()
    .notEmpty()
    .withMessage(`${label} is mandatory`)
    .bail()
    .isLength({
      min: AUTH_RULES.fullName.minLength,
      max: AUTH_RULES.fullName.maxLength,
    })
    .withMessage(
      `${label} must be between ${AUTH_RULES.fullName.minLength} and ${AUTH_RULES.fullName.maxLength} characters`,
    );

const userNameValidation = (field = "userName", label = "Username"): ValidationChain =>
  body(field)
    .trim()
    .notEmpty()
    .withMessage(`${label} is mandatory`)
    .bail()
    .isLength({
      min: AUTH_RULES.userName.minLength,
      max: AUTH_RULES.userName.maxLength,
    })
    .withMessage(
      `${label} must be between ${AUTH_RULES.userName.minLength} and ${AUTH_RULES.userName.maxLength} characters`,
    );

const strongPasswordValidation = (field = "password", label = "Password"): ValidationChain =>
  body(field)
    .trim()
    .notEmpty()
    .withMessage(`${label} is mandatory`)
    .bail()
    .isLength({
      min: AUTH_RULES.password.minLength,
      max: AUTH_RULES.password.maxLength,
    })
    .withMessage(
      `${label} must be between ${AUTH_RULES.password.minLength} and ${AUTH_RULES.password.maxLength} characters`,
    )
    .bail()
    .matches(AUTH_RULES.passwordRegex.lowercase)
    .withMessage(`${label} must contain at least one lowercase letter`)
    .bail()
    .matches(AUTH_RULES.passwordRegex.uppercase)
    .withMessage(`${label} must contain at least one uppercase letter`)
    .bail()
    .matches(AUTH_RULES.passwordRegex.number)
    .withMessage(`${label} must contain at least one number`)
    .bail()
    .matches(AUTH_RULES.passwordRegex.symbol)
    .withMessage(`${label} must contain at least one symbol`)
    .bail()
    .matches(AUTH_RULES.passwordRegex.noWhitespace)
    .withMessage(`${label} must not contain spaces`);

const requiredPasswordValidation = (field = "password", label = "Password"): ValidationChain =>
  body(field).trim().notEmpty().withMessage(`${label} is mandatory`);

const userAuthenticationValidator = () => [emailValidation("email"), requiredPasswordValidation("password")];

const userRegistrationValidator = () => [
  fullNameValidation("fullName"),
  userNameValidation("userName"),
  emailValidation("email"),
  strongPasswordValidation("password"),
];

const changePasswordValidator = () => [
  requiredPasswordValidation("password", "Old Password"),
  strongPasswordValidation("newPassword", "New Password"),
];

const requestResetPasswordValidator = () => [emailValidation("email")];

const resetPasswordValidator = () => [strongPasswordValidation("newPassword", "New password")];

export {
  userRegistrationValidator,
  userAuthenticationValidator,
  changePasswordValidator,
  requestResetPasswordValidator,
  resetPasswordValidator,
};
