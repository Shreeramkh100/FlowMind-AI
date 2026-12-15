import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  refreshAccessToken,
  verifyEmail,
  resendVerifyEmail,
  changePassword,
  requestResetPassword,
  resetPassword,
} from "./auth.controllers.js";

//Middlewares
import verifyJWT from "../../middlewares/auth.middlewares.js";

//Validators
import validate from "../../middlewares/validator.middlewares.js";
import {
  registrationSchema,
  loginSchema,
  verifyEmailRequestSchema,
  forgetPasswordSchema,
  resetPasswordRequestSchema,
  changePasswordSchema,
} from "@flowmind/shared";

const authRouter = Router();

//Unsecure routes
authRouter.route("/register").post(validate(registrationSchema), registerUser);
authRouter.route("/login").post(validate(loginSchema), loginUser);
authRouter.route("/refresh-token").post(refreshAccessToken);
authRouter.route("/verify-email/:verificationToken").get(validate(verifyEmailRequestSchema), verifyEmail);
authRouter.route("/password/forgot-password").post(validate(forgetPasswordSchema), requestResetPassword);
authRouter.route("/password/reset-password/:resetToken").post(validate(resetPasswordRequestSchema), resetPassword);

//Secure Routes
authRouter.route("/logout").post(verifyJWT, logoutUser);
authRouter.route("/current-user").get(verifyJWT, getCurrentUser);
authRouter.route("/resend-email-verification").post(verifyJWT, resendVerifyEmail);
authRouter.route("/password/change-password").post(verifyJWT, validate(changePasswordSchema), changePassword);

export default authRouter;
