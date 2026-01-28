import { User, UserRole } from "../../../entities/user";
import { PrismaClient } from "../../../generated/prisma/client";
import { UserRepository } from "../user.repository";

export class UserRepositoryPrisma implements UserRepository {
  private constructor(readonly prisma: PrismaClient) {}

  public static build(prisma: PrismaClient) {
    return new UserRepositoryPrisma(prisma);
  }

  public async save(user: User): Promise<void> {
    const data = {
      id: user.id,
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role,
    };
    console.log(data);
    await this.prisma.user.create({
      data,
    });
  }
  public async find(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!user) return null;

    const { name, email, passwordHash, role } = user;

    const updatedUser = User.with(
      id,
      name,
      email,
      passwordHash,
      role as UserRole,
    );

    return updatedUser;
  }

  public async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) return null;

    const { id, name, passwordHash, role } = user;

    const userFound = User.with(
      id,
      name,
      email,
      passwordHash,
      role as UserRole,
    );

    return userFound;
  }

  public async list(): Promise<User[]> {
    const users = await this.prisma.user.findMany();

    const usersData: User[] = users.map((user) => {
      const { id, name, email, passwordHash, role } = user;
      return User.with(id, name, email, passwordHash, role as UserRole);
    });

    return usersData;
  }

  public async update(user: User): Promise<void> {
    const data = {
      id: user.id,
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
    };

    await this.prisma.user.update({
      where: {
        id: user.id,
      },
      data,
    });
  }

  public async delete(id: string): Promise<void> {
    await this.prisma.user.delete({
      where: {
        id,
      },
    });
  }
}
