import { Request, Response } from "express";
import { UserRepositoryPrisma } from "../../../repositories/user/prisma/user.repository.prisma";
import { prisma } from "../../../utils/prisma.util";
import { UserServiceImplementation } from "../../../service/user/implementation/user.service.implementation";

export class UserController {
  private constructor() {}

  public static build() {
    return new UserController();
  }

  public async list(request: Request, response: Response) {
    const repository = UserRepositoryPrisma.build(prisma);
    const service = UserServiceImplementation.build(repository);

    const data = await service.list();

    const output = {
      users: data.users,
    };

    response.status(200).json(output);
  }

  public async create(request: Request, response: Response) {
    const { name, email, passwordHash, role } = request.body;

    const repository = UserRepositoryPrisma.build(prisma);
    const service = UserServiceImplementation.build(repository);

    const data = await service.create(name, email, passwordHash, role);

    const output = {
      id: data.id,
      name,
      email,
      passwordHash,
      role,
    };

    response.status(201).json(output).send();
  }
}
