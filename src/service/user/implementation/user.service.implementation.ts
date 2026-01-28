import { ResetPasswordToken } from "../../../entities/resetPasswordToken";
import { User, UserRole } from "../../../entities/user";
import { IMailProvider } from "../../../providers/mailProvider/mail.provider.interface";
import { resetPasswordTemplate } from "../../../providers/mailProvider/templates/reset-password.template";
import { welcomeUserTemplate } from "../../../providers/mailProvider/templates/welcome-user.template";
import { ResetPasswordTokenRepository } from "../../../repositories/resetPasswordToken/reset-password-token.repository";
import { UserRepository } from "../../../repositories/user/user.repository";
import { AppError } from "../../../utils/app-error.util";
import { generateToken } from "../../../utils/generateToken.util";
import { hashPassword } from "../../../utils/hash.util";
import {
  CreateUserOutputDTO,
  UserFindOutputDTO,
  UserListOutputDTO,
  UserService,
} from "../user.service";

export class UserServiceImplementation implements UserService {
  private constructor(
    readonly repository: UserRepository,
    readonly mailprovider: IMailProvider,
    readonly resetPassTokenRepo: ResetPasswordTokenRepository,
  ) {}

  public static build(
    respository: UserRepository,
    mailProvider: IMailProvider,
    resetPassTokenRepo: ResetPasswordTokenRepository,
  ) {
    return new UserServiceImplementation(
      respository,
      mailProvider,
      resetPassTokenRepo,
    );
  }

  public async create(
    name: string,
    email: string,
    password: string,
    role: UserRole,
  ): Promise<CreateUserOutputDTO> {
    const passwordHash = await hashPassword(password);

    const newUser = User.build(name, email, passwordHash, role);

    await this.repository.save(newUser);

    const output: CreateUserOutputDTO = {
      id: newUser.id,
      name: newUser.name,
      passwordHash: passwordHash,
      role: newUser.role,
    };

    await this.mailprovider.sendMail(
      welcomeUserTemplate({
        name: newUser.name,
        email: newUser.email,
      }),
    );

    // try {
    //   await this.mailprovider.sendMail({
    //     to: newUser.email,
    //     subject: "Bem-vindo!",
    //     body: `<p>Olá <strong>${newUser.name}</strong>, seja bem-vindo!</p>`,
    //   });
    //   console.log("✅ Email enviado com sucesso!");
    // } catch (error) {
    //   console.error("Erro ao enviar welcome email", error);
    // }

    return output;
  }
  public async list(): Promise<UserListOutputDTO> {
    const users = await this.repository.list();

    const usersDTO = users.map((user) => {
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      };
    });

    const output: UserListOutputDTO = {
      users: usersDTO,
    };
    return output;
  }

  public async find(id: string): Promise<UserFindOutputDTO> {
    const user = await this.repository.find(id);

    if (!user) throw Error("Usuário não encontrado");

    const output: UserFindOutputDTO = {
      id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    return output;
  }

  public async update(id: string, name: string, email: string, role: UserRole) {
    const user = await this.repository.find(id);

    if (!user) throw Error("Usuário não encontrado!");

    if (name) user.changeName(name);
    if (email) user.changeEmail(email);
    if (role) user.changeRole(role);

    await this.repository.update(user);

    const output = {
      id,
      name,
      email,
      role,
    };

    return output;
  }

  public async delete(id: string) {
    await this.repository.delete(id);
  }

  public async requestPasswordReset(email: string): Promise<void> {
    const user = await this.repository.findByEmail(email);

    if (!user) throw new AppError("Algo deu errado", 400);

    const token = generateToken();

    const resetToken = ResetPasswordToken.build(user.id, token);

    await this.resetPassTokenRepo.save(resetToken);

    const resetLink = resetToken.token;

    await this.mailprovider.sendMail(
      resetPasswordTemplate({
        name: user.name,
        email: user.email,
        token: resetLink,
      }),
    );

    // await this.mailprovider.sendMail({
    //   to: user.email,
    //   subject: "Reset Password",
    //   body: `token : ${resetLink}`,
    // });
  }
  public async resetPassword(
    token: string,
    newPassword: string,
  ): Promise<void> {
    const resetToken = await this.resetPassTokenRepo.findByToken(token);

    if (!resetToken || resetToken.isUsed() || resetToken.isExpired()) {
      throw new AppError("Token inválido", 400);
    }
    const user = await this.repository.find(resetToken.userId);

    if (!user) {
      throw new AppError("Usuário não identificado", 404);
    }

    const hash = await hashPassword(newPassword);

    user.changePassword(hash);

    await this.repository.update(user);
    resetToken.markAsUsed();

    await this.resetPassTokenRepo.updateToken(resetToken);
  }
}
