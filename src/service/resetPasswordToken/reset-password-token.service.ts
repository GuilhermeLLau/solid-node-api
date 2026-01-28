export type CreateResetPasswordTokenDTO = {
  id: string;
  token: string;
  expiresAt: Date;
  usedAt?: Date;
  createdAt: Date;
  userId: string;
};

export type FindResetPasswordTokenDTO = {
  id: string;
  token: string;
  expiresAt: Date;
  usedAt?: Date | undefined;
  createdAt: Date;
  userId: string;
};

export interface ResetPasswordTokenService {
  create(userId: string): Promise<CreateResetPasswordTokenDTO>;
  find(id: string): Promise<FindResetPasswordTokenDTO | null>;
}
