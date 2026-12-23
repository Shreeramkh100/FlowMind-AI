import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";

import ApiError from "../utils/apiError.utils.js";

const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  const isApiError = error instanceof ApiError;
  const isModelDuplicateError = error instanceof mongoose.mongo.MongoServerError && error.code === 11000;
  const isModelValidationError = error instanceof mongoose.Error.ValidationError;

  let statusCode = 500;
  let message = "Something went wrong";
  let errors: unknown[] = [];

  // Handle application-level errors
  if (isApiError) {
    statusCode = error.statusCode;
    message = error.message;
    errors = error.errors;
  }

  // Handle duplicate records from unique indexes
  else if (isModelDuplicateError) {
    statusCode = 409;
    const fields = Object.keys(error.keyPattern ?? {});
    message = `Duplicate ${fields.join(", ")} already exists`;
  }

  // Handle Mongoose schema validation errors
  else if (isModelValidationError) {
    statusCode = 400;
    message = "Model validation failed";
    errors = Object.values(error.errors).map((err) => ({
      [err.path]: err.message,
    }));
  }

  // Handle all unrecognized errors as internal server errors
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
    statusCode,
  });
};

export default errorHandler;
