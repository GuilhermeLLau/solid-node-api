import { UserRole } from "../../entities/user";

export type CreateUserOutputDTO = {
  id: string;
  name: string;
  role: UserRole;
};

export type UserListOutputDTO = {
  users: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  }[];
};

export interface UserService {
  create(
    name: string,
    email: string,
    passwordHash: string,
    role: UserRole,
  ): Promise<CreateUserOutputDTO>;
  list(): Promise<UserListOutputDTO>;
}
