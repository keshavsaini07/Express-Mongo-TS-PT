import { StatusCodes } from "http-status-codes";
import { successResponse } from "../utils/common/response";
import { Request, Response } from "express";

const info = (req: Request, res: Response) => {
  res.status(StatusCodes.OK).json(successResponse({ msg: "API is live!" }));
};

export default {
  info,
};
