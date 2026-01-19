import { Request, Response } from "express";
import { UserRepositoryPrisma } from "../../../repositories/user/prisma/user.repository.prisma";
import { prisma } from "../../../utils/prisma.util";
import { UserServiceImplementation } from "../../../service/user/implementation/user.service.implementation";

type UserParamsId = {
  id: string;
};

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

    response.status(201).json(output);
  }

  public async find(request: Request, response: Response) {
    const id = request.params.id;

    if (!id) {
      response.status(400).json({ error: "ID is required" });
      return;
    }

    const repository = UserRepositoryPrisma.build(prisma);
    const service = UserServiceImplementation.build(repository);

    const user = await service.find(id);

    const output = {
      id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    response.status(200).json(output);
  }

  public async update(request: Request<UserParamsId>, response: Response) {
    const id = request.params.id;

    const { name, email, role } = request.body;

    const repository = UserRepositoryPrisma.build(prisma);
    const service = UserServiceImplementation.build(repository);

    const result = await service.update(id, name, email, role);

    return response.status(200).json(result);
  }

  public async delete(request: Request<UserParamsId>, response: Response) {
    const id = request.params.id;

    const repository = UserRepositoryPrisma.build(prisma);
    const service = UserServiceImplementation.build(repository);

    await service.delete(id);

    return response.status(200).json({ message: "Usuário deletado" });
  }
}
