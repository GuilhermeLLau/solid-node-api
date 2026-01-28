import { ResetPasswordToken } from "../../../entities/resetPasswordToken";
import { ResetPasswordTokenRepository } from "../../../repositories/resetPasswordToken/reset-password-token.repository";
import { AppError } from "../../../utils/app-error.util";
import { generateToken } from "../../../utils/generateToken.util";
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
    const token = generateToken();
    const newToken = ResetPasswordToken.build(userId, token);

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
  public async find(token: string): Promise<FindResetPasswordTokenDTO | null> {
    const tokenFound = await this.repository.findByToken(token);

    if (!tokenFound) {
      throw new AppError("Token inválido", 404);
    }

    const output: FindResetPasswordTokenDTO = {
      id: tokenFound.id,
      token: tokenFound.token,
      expiresAt: tokenFound.expiresAt,
      usedAt: tokenFound.usedAt,
      createdAt: tokenFound.createdAt,
      userId: tokenFound.userId,
    };

    return output;
  }
}
