import { UserRepository } from "../repositories/user.repository";
import { User } from "../utils/models/User";
import { BadRequestError, NotFoundError } from "../utils/errors/HttpErrors";
import { CreateUserDTOType } from "../dto/user.dto";

const userRepository = new UserRepository();

const getUserById = async (id: number): Promise<User> => {
  const user = await userRepository.findById(id);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
};

const createUser = async (data: CreateUserDTOType): Promise<User> => {
  if (!data.email) {
    throw new BadRequestError("Email is required");
  }

  return userRepository.create(data);
};

export default {
  getUserById,
  createUser,
};
