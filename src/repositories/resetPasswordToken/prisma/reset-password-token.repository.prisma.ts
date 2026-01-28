import { ResetPasswordToken } from "../../../entities/resetPasswordToken";
import { PrismaClient } from "../../../generated/prisma/client";
import { ResetPasswordTokenRepository } from "../reset-password-token.repository";

export class ResetPasswordTokenRepositoryPrisma implements ResetPasswordTokenRepository {
  private constructor(readonly prisma: PrismaClient) {}

  public static build(prisma: PrismaClient) {
    return new ResetPasswordTokenRepositoryPrisma(prisma);
  }

  public async save(resetPasswordToken: ResetPasswordToken): Promise<void> {
    const data = {
      id: resetPasswordToken.id,
      token: resetPasswordToken.token,
      expiresAt: resetPasswordToken.expiresAt,
      usedAt: resetPasswordToken.usedAt ?? null,
      createdAt: resetPasswordToken.createdAt,
      userId: resetPasswordToken.userId,
    };

    await this.prisma.resetPasswordToken.create({ data });
  }
  public async findByToken(token: string): Promise<ResetPasswordToken | null> {
    const tokenFound = await this.prisma.resetPasswordToken.findUnique({
      where: { token },
    });

    if (!tokenFound) throw new Error("Token não encontrado");

    const { id, expiresAt, usedAt, createdAt, userId } = tokenFound;

    const output = ResetPasswordToken.with(
      id,
      token,
      expiresAt,
      createdAt,
      userId,
      usedAt ?? undefined,
    );
    return output;
  }

  public async updateToken(
    resetPasswordToken: ResetPasswordToken,
  ): Promise<void> {
    const data = {
      id: resetPasswordToken.id,
      token: resetPasswordToken.token,
      expiresAt: resetPasswordToken.expiresAt,
      createdAt: resetPasswordToken.createdAt,
      userId: resetPasswordToken.userId,
      usedAt: resetPasswordToken.usedAt ?? null,
    };

    await this.prisma.resetPasswordToken.update({
      where: {
        id: resetPasswordToken.id,
      },
      data,
    });
  }
}
