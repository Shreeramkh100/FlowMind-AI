import { Schema, model, type Model } from "mongoose";
import bcrypt from "bcrypt";
import jwt, { type SignOptions } from "jsonwebtoken";
import crypto from "crypto";
import { HashRound, BufferVal } from "../utils/constants/constants.js";

// User document interface
export interface User {
  avatar: {
    url: string;
    localPath: string;
  };
  userName: string;
  email: string;
  fullName: string;
  password: string;
  isEmailVerified: boolean;
  refreshToken?: string | null;
  forgotPasswordToken?: string | null;
  forgotPasswordExpiry?: Date | null;
  emailVerificationToken?: string;
  emailVerificationExpiry?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Temporary token response
interface TemporaryToken {
  unhashedToken: string;
  hashedToken: string;
  tokenExpiry: Date;
}

// Instance methods
interface UserMethods {
  isPasswordCorrect(password: string): Promise<boolean>;
  generateAccessToken(): string;
  generateRefreshToken(): string;
  generateTemporaryToken(): TemporaryToken;
}

// Mongoose model type
type UserModel = Model<User, {}, UserMethods>;

// Schema
const userSchema = new Schema<User, UserModel, UserMethods>(
  {
    avatar: {
      url: {
        type: String,
        default: "https://placehold.net/avatar-5.png",
      },
      localPath: {
        type: String,
        default: "",
      },
    },
    userName: {
      type: String,
      required: [true, "Username is Required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is Required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: [true, "Fullname is Required"],
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is Required"],
      select: false,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    //JWT Tokens
    refreshToken: {
      type: String,
    },
    forgotPasswordToken: {
      type: String,
    },
    forgotPasswordExpiry: {
      type: Date,
    },
    emailVerificationToken: {
      type: String,
    },
    emailVerificationExpiry: {
      type: Date,
    },
  },
  { timestamps: true },
);

//Hooks
//Either use next() or async-await
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  this.password = await bcrypt.hash(this.password, HashRound);
});

//Methods
userSchema.methods.isPasswordCorrect = async function (password: string): Promise<boolean> {
  const isPasswordCorrect = await bcrypt.compare(password, this.password);
  return isPasswordCorrect;
};

//Access Token
userSchema.methods.generateAccessToken = function (): string {
  const secret = process.env.ACCESS_TOKEN_SECRET;
  const expiresIn = process.env.ACCESS_TOKEN_EXPIRY;

  if (!secret || !expiresIn) {
    throw new Error("Access token configuration is missing");
  }
  const accessToken = jwt.sign(
    {
      _id: this._id,
      userName: this.userName,
      email: this.email,
    },
    secret,
    {
      expiresIn: expiresIn as NonNullable<SignOptions["expiresIn"]>,
    },
  );
  return accessToken;
};

//Refresh Token
userSchema.methods.generateRefreshToken = function (): string {
  const secret = process.env.REFRESH_TOKEN_SECRET;
  const expiresIn = process.env.REFRESH_TOKEN_EXPIRY;

  if (!secret || !expiresIn) {
    throw new Error("Refresh token configuration is missing");
  }
  const refreshToken = jwt.sign(
    {
      _id: this._id,
    },
    secret,
    {
      expiresIn: expiresIn as NonNullable<SignOptions["expiresIn"]>,
    },
  );
  return refreshToken;
};

//Temporary Token (Without Data Token)
userSchema.methods.generateTemporaryToken = function (): TemporaryToken {
  const unhashedToken = crypto.randomBytes(BufferVal).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(unhashedToken).digest("hex");
  const tokenExpiry = new Date(Date.now() + 20 * 60 * 1000); //20 minutes
  return { unhashedToken, hashedToken, tokenExpiry };
};

// Model
const User = model<User, UserModel>("User", userSchema);

export default User;
