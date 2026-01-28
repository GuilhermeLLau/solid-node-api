export enum UserRole {
  USER = "user",
  ADMIN = "admin",
}

export type UserProps = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
};

export class User {
  private constructor(readonly props: UserProps) {}

  public static build(
    name: string,
    email: string,
    passwordHash: string,
    role: UserRole,
  ) {
    return new User({
      id: crypto.randomUUID().toString(),
      name,
      email,
      passwordHash,
      role,
    });
  }

  public static with(
    id: string,
    name: string,
    email: string,
    passwordHash: string,
    role: UserRole,
  ) {
    return new User({
      id,
      name,
      email,
      passwordHash,
      role,
    });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }

  public get email() {
    return this.props.email;
  }

  public get passwordHash() {
    return this.props.passwordHash;
  }

  public get role() {
    return this.props.role;
  }

  public isAdmin(): boolean {
    return this.props.role === UserRole.ADMIN;
  }

  public changeName(name: string) {
    this.props.name = name;
  }

  public changeEmail(email: string) {
    this.props.email = email;
  }

  public changePassword(password: string) {
    this.props.passwordHash = password;
  }

  public changeRole(role: UserRole) {
    this.props.role = role;
  }
}
