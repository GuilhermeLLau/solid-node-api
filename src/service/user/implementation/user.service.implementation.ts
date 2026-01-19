import { User, UserRole } from "../../../entities/user";
import { UserRepository } from "../../../repositories/user/user.repository";
import {
  CreateUserOutputDTO,
  UserListOutputDTO,
  UserService,
} from "../user.service";

export class UserServiceImplementation implements UserService {
  private constructor(readonly repository: UserRepository) {}

  public static build(respository: UserRepository) {
    return new UserServiceImplementation(respository);
  }

  public async create(
    name: string,
    email: string,
    passwordHash: string,
    role: UserRole,
  ): Promise<CreateUserOutputDTO> {
    const newUser = User.build(name, email, passwordHash, role);

    await this.repository.save(newUser);

    const output: CreateUserOutputDTO = {
      id: newUser.id,
      name: newUser.name,
      role: newUser.role,
    };

    return output;
  }
  public async list(): Promise<UserListOutputDTO> {
    const users = await this.repository.list();

    const usersDTO = users.map((user) => {
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      };
    });

    const output: UserListOutputDTO = {
      users: usersDTO,
    };
    return output;
  }
}
