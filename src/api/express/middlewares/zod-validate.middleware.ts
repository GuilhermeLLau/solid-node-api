import { z, ZodObject, ZodType } from "zod";
import { ParamsDictionary } from "express-serve-static-core";
import { Request, Response, NextFunction } from "express";

export function validate(schema: ZodObject) {
  return (request: Request, response: Response, next: NextFunction) => {
    const result = schema.safeParse(request.body);

    if (!result.success) {
      const flatten = z.flattenError(result.error);
      return response.status(400).json({
        message: "Error",
        errors: flatten,
      });
    }

    request.body = result.data;
    next();
  };
}

export function validateParams(schema: ZodType<ParamsDictionary>) {
  return (request: Request, response: Response, next: NextFunction) => {
    const result = schema.safeParse(request.params);
    console.log(request.params.id);
    if (!result.success) {
      const flatten = z.flattenError(result.error);
      return response.status(400).json({
        message: "Error",
        errors: flatten,
      });
    }

    request.params = result.data;
    console.log(request.params);
    next();
  };
}
