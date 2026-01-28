import { ResetPasswordToken } from "../../../entities/resetPasswordToken";
import { ResetPasswordTokenRepository } from "../../../repositories/resetPasswordToken/reset-password-token.repository";
import {
  CreateResetPasswordTokenDTO,
  FindResetPasswordTokenDTO,
  ResetPasswordTokenService,
} from "../reset-password-token.service";

export class ResetPasswordTokenServiceImplementation implements ResetPasswordTokenService {
  private constructor(readonly repository: ResetPasswordTokenRepository) {}

  public static build(repository: ResetPasswordTokenRepository) {
    return new ResetPasswordTokenServiceImplementation(repository);
  }

  public async create(userId: string): Promise<CreateResetPasswordTokenDTO> {
    const newToken = ResetPasswordToken.build(userId);

    await this.repository.save(newToken);

    const output: CreateResetPasswordTokenDTO = {
      id: newToken.id,
      token: newToken.token,
      expiresAt: newToken.expiresAt,
      createdAt: newToken.createdAt,
      userId,
    };

    return output;
  }
  public async find(id: string): Promise<FindResetPasswordTokenDTO | null> {
    const tokenFound = await this.repository.find(id);

    if (!tokenFound) {
      throw new Error("Token não encontrado");
    }

    const output: FindResetPasswordTokenDTO = {
      id,
      token: tokenFound.id,
      expiresAt: tokenFound.expiresAt,
      usedAt: tokenFound.usedAt,
      createdAt: tokenFound.createdAt,
      userId: tokenFound.userId,
    };

    return output;
  }
}
