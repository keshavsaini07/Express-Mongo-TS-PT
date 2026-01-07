import { IUser } from "./types";
import { IUserDocument } from "../models/User";

export const mapUserToDomain = (user: IUserDocument): IUser => ({
  _id: user._id.toString(),
  email: user.email,
  name: user.name,
  isActive: user.isActive,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});
