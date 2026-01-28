import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../../../../utils/app-error.util";

export function errorMiddleware(
  error: Error,
  request: Request,
  response: Response,
  next: NextFunction,
) {
  if (error instanceof ZodError) {
    return response.status(400).json({
      message: "Erro de validação",
      errors: error.issues,
    });
  }

  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      message: error.message,
    });
  }

  console.error(error);

  return response.status(500).json({
    message: "Erro interno do servidor",
  });
}
