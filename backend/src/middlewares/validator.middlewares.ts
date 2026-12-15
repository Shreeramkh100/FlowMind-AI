import type { RequestHandler } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import type { ParsedQs } from "qs";
import type { ZodType } from "zod";
import ApiError from "../utils/apiError.js";

type RequestSchemas = {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
};

type ValidationConfig = ZodType | RequestSchemas;

const isRequestSchemas = (value: ValidationConfig): value is RequestSchemas => {
  return !("safeParse" in value);
};

const validate = (schema: ValidationConfig): RequestHandler => {
  const schemas: RequestSchemas = isRequestSchemas(schema) ? schema : { body: schema };

  return (req, res, next) => {
    const errors: Record<string, string>[] = [];

    for (const target of ["body", "params", "query"] as const) {
      const targetSchema = schemas[target];

      if (!targetSchema) continue;

      const result = targetSchema.safeParse(req[target]);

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
      throw new ApiError(400, "Data is Invalid", errors);
    }

    return next();
  };
};

export default validate;
