import type { CookieOptions } from "express";
import type { Types } from "mongoose";
import User from "../../models/users.models.js";
import ApiError from "../../utils/apiError.utils.js";

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
};

const accessTokenCookieOptions: CookieOptions = {
  ...cookieOptions,
  maxAge: Number(process.env.ACCESS_TOKEN_EXPIRY_COOKIES),
};

const refreshTokenCookieOptions: CookieOptions = {
  ...cookieOptions,
  maxAge: Number(process.env.REFRESH_TOKEN_EXPIRY_COOKIES),
};

// Generate authentication tokens and persist the refresh token.
const generateAccessandRefreshTokens = async (id: Types.ObjectId) => {
  const user = await User.findById(id);

  if (!user) {
    throw new ApiError(404, "User not found to generate Access and Refresh Token");
  }
  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  // Store Refresh token in database
  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return { accessToken, refreshToken };
};

export { cookieOptions, accessTokenCookieOptions, refreshTokenCookieOptions, generateAccessandRefreshTokens };
