import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors/AppError";
import { StatusCodes } from "http-status-codes";
import { errorResponse } from "../utils/common/response";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  // Log error (replace with logger later)
  console.error(err);

  // Known (operational) errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(errorResponse(err.message));
  }

  // Unknown / programming errors
  return res
    .status(StatusCodes.INTERNAL_SERVER_ERROR)
    .json(errorResponse("Internal Server Error"));
}
