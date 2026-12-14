import type { RequestHandler } from "express";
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
    const requestData = {
      body: req.body,
      params: req.params,
      query: req.query,
    };

    const validated: RequestSchemas = {};
    const errors: Record<string, string>[] = [];

    for (const target of ["body", "params", "query"] as const) {
      const targetSchema = schemas[target];

      if (!targetSchema) continue;

      const result = targetSchema.safeParse(requestData[target]);

      if (result.success) {
        Object.assign(validated, { [target]: result.data });
      } else {
        errors.push(
          ...result.error.issues.map((issue) => ({
            [issue.path.length > 0 ? `${target}.${issue.path.join(".")}` : target]: issue.message,
          })),
        );
      }
    }

    if (errors.length > 0) {
      throw new ApiError(400, "Data is Invalid", errors);
    }

    res.locals.validated = validated;

    return next();
  };
};

export default validate;
