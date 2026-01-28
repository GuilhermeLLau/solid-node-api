import { UserRole } from "../../entities/user";

export type CreateUserOutputDTO = {
  id: string;
  name: string;
  passwordHash: string;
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

export type UserFindOutputDTO = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type UpdateUserOutputDTO = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export interface UserService {
  create(
    name: string,
    email: string,
    password: string,
    role: UserRole,
  ): Promise<CreateUserOutputDTO>;
  list(): Promise<UserListOutputDTO>;
  find(id: string): Promise<UserFindOutputDTO>;
  update(
    id: string,
    name: string,
    email: string,
    role: UserRole,
  ): Promise<UserFindOutputDTO>;
  delete(id: string): Promise<void>;
  requestPasswordReset(email: string): Promise<void>;
  resetPassword(token: string, newPassword: string): Promise<void>;
}
