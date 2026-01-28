import { ResetPasswordToken } from "../../entities/resetPasswordToken";

export interface ResetPasswordTokenRepository {
  save(resetPasswordToken: ResetPasswordToken): Promise<void>;
  findByToken(token: string): Promise<ResetPasswordToken | null>;
  updateToken(resetPasswordToken: ResetPasswordToken): Promise<void>;
}
