import { Router } from "express";
import UserController from "../controllers/user.controller";
import userMiddleware from "../middlewares/user.middleware";
import { asyncHandler } from "../middlewares/async.middleware";
import { CreateUserDTO, UserIdParamDTO } from "../dto/user.dto";
import z from "zod";

const router = Router();

router.post(
  "/create",
  userMiddleware.validateReq(
    // checks for input types and does validation in the middleware
    z.object({
      body: CreateUserDTO,
    })
  ),
  asyncHandler(UserController.createUser)
);

router.get(
  "/:id",
  userMiddleware.validateReq(
    z.object({
      params: UserIdParamDTO,
    })
  ),
  asyncHandler(UserController.getUserById)
);

export default router;
