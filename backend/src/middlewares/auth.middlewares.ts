import crypto from "crypto";
import asyncHandler from "../utils/asyncHandler.utils.js";
import User from "../models/users.models.js";
import ApiError from "../utils/apiError.utils.js";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { redis } from "../config/redisConnection.js";

const verifyJWT = asyncHandler(async (req, res, next) => {
  // Extract access token from cookies (Web) or Authorization header (Mobile)
  const token = req.cookies?.accessToken || req.headers?.authorization?.replace("Bearer ", "");

  if (!token) {
    throw new ApiError(401, "Access token is missing");
  }

  const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;

  if (!accessTokenSecret) {
    throw new ApiError(500, "Access token configuration is missing");
  }

  let decodedToken: JwtPayload & { _id: string };

  // Verify token signature and expiry
  try {
    decodedToken = jwt.verify(token, accessTokenSecret) as JwtPayload & { _id: string };
  } catch (error) {
    throw new ApiError(401, "Invalid or expired access token");
  }

  // Generate hash of access token
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  // Check Redis blacklist
  const blacklistKey = `blacklist:${decodedToken._id}:${tokenHash}`;
  const isBlacklisted = await redis.exists(blacklistKey);

  if (isBlacklisted) {
    throw new ApiError(401, "Access token has been revoked");
  }

  const user = await User.findById(decodedToken._id).select(
    "-isEmailVerified -refreshToken -emailVerificationExpiry -emailVerificationToken",
  );

  if (!user) {
    throw new ApiError(401, "User not found");
  }

  // Attach user for downstream controllers
  req.user = user;
  req.accessToken = token;

  return next();
});

export default verifyJWT;
