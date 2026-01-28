export type ResetPasswordTokenProps = {
  id: string;
  token: string;
  expiresAt: Date;
  usedAt?: Date;
  createdAt: Date;
  userId: string;
};

export class ResetPasswordToken {
  private constructor(readonly props: ResetPasswordTokenProps) {}

  public static build(userId: string) {
    const now = new Date();
    return new ResetPasswordToken({
      id: crypto.randomUUID().toString(),
      token: crypto.randomUUID().toString(),
      createdAt: now,
      expiresAt: new Date(now.getTime() + 30 * 60 * 1000),
      userId,
    });
  }

  public static with(
    id: string,
    token: string,
    expiresAt: Date,
    createdAt: Date,
    userId: string,
    usedAt?: Date,
  ) {
    return new ResetPasswordToken({
      id,
      token,
      expiresAt,
      createdAt,
      userId,
      ...(usedAt !== undefined && { usedAt }),
    });
  }

  public get id() {
    return this.props.id;
  }

  public get token() {
    return this.props.token;
  }

  public get userId() {
    return this.props.userId;
  }

  public get expiresAt() {
    return this.props.expiresAt;
  }

  public get createdAt() {
    return this.props.createdAt;
  }

  public get usedAt() {
    return this.props.usedAt;
  }

  public isExpired(): boolean {
    return new Date() > this.props.expiresAt;
  }

  public isUsed(): boolean {
    return !!this.props.usedAt;
  }

  public markAsUsed() {
    if (this.isUsed()) return;

    this.props.usedAt = new Date();
  }
}
