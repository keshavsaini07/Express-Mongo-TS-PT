import { Request, Response } from "express";
import UserService from "../services/user.service";
import { StatusCodes } from "http-status-codes";
import { successResponse } from "../utils/common/response";
import { CreateUserDTOType, CreateUserResponseDTO, CreateUserResponseDTOType } from "../dto/user.dto";

const createUser = async (req: Request, res: Response) => {
  const data = req.body as CreateUserDTOType;
  const user = await UserService.createUser(data);
  const result = CreateUserResponseDTO.parse(user);
  res
    .status(StatusCodes.CREATED)
    .json(
      successResponse(result, "User fetched successfully.")
    );
};

const getUserById = async (req: Request, res: Response) => {
  const userId = Number(req.params.id);
  const user = await UserService.getUserById(userId);
  res.status(StatusCodes.OK).json(successResponse(user, "User found."));
};

export default {
  createUser,
  getUserById,
};
