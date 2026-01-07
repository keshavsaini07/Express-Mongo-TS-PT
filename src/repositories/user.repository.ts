import { CreateUserDTOType } from "../dto/user.dto";
import { mapUserToDomain } from "../utils/common/mappers";
import { IUser } from "../utils/common/types";
import { IUserDocument, User } from "../utils/models/User";

export class UserRepository {
  async create(data: CreateUserDTOType): Promise<IUser> {
    const user = await User.create(data);
    return this.toDomain(user);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    const user = await User.findOne({ email });
    return user ? mapUserToDomain(user) : null;
  }

  async findById(id: string): Promise<IUser | null> {
    const user = await User.findById(id);
    return user ? this.toDomain(user) : null;
  }

  async findActiveUsers(): Promise<IUser[]> {
    const users = await User.find({ isActive: true });
    return users.map(mapUserToDomain);
  }

  /** Map Mongo document → domain object */
  private toDomain(user: IUserDocument): IUser {
    return {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
