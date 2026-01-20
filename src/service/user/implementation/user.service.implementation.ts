import { User, UserRole } from "../../../entities/user";
import { UserRepository } from "../../../repositories/user/user.repository";
import { hashPassword } from "../../../utils/hash.util";
import {
  CreateUserOutputDTO,
  UserFindOutputDTO,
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
    password: string,
    role: UserRole,
  ): Promise<CreateUserOutputDTO> {
    const passwordHash = await hashPassword(password);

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

  public async find(id: string): Promise<UserFindOutputDTO> {
    const user = await this.repository.find(id);

    if (!user) throw Error("Usuário não encontrado");

    const output: UserFindOutputDTO = {
      id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    return output;
  }

  public async update(id: string, name: string, email: string, role: UserRole) {
    const user = await this.repository.find(id);

    if (!user) throw Error("Usuário não encontrado!");

    if (name) user.changeName(name);
    if (email) user.changeEmail(email);
    if (role) user.changeRole(role);

    await this.repository.update(user);

    const output = {
      id,
      name,
      email,
      role,
    };

    return output;
  }

  public async delete(id: string) {
    await this.repository.delete(id);
  }
}
