import type { RequestHandler } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import type { ParsedQs } from "qs";
import type { ZodType } from "zod";
import ApiError from "../utils/apiError.utils.js";

type ValidationConfig = {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
};

const validate = (schemas: ValidationConfig): RequestHandler => {
  return (req, res, next) => {
    const errors: Record<string, string>[] = [];

    for (const target of ["body", "params", "query"] as const) {
      const schema = schemas[target];

      if (!schema) continue;

      const result = schema.safeParse(req[target]);

      if (result.success) {
        switch (target) {
          case "body":
            req.body = result.data;
            break;

          case "params":
            req.params = result.data as ParamsDictionary;
            break;

          case "query":
            req.query = result.data as ParsedQs;
            break;
        }
      } else {
        errors.push(
          ...result.error.issues.map((issue) => ({
            [issue.path.length ? issue.path.join(".") : target]: issue.message,
          })),
        );
      }
    }

    if (errors.length > 0) {
      throw new ApiError(400, "Data is invalid", errors);
    }

    next();
  };
};

export default validate;
