import "dotenv/config";

import nodemailer, { Transporter } from "nodemailer";
import { IMailProvider, IMessage } from "../mail.provider.interface";

export class NodeMailProvider implements IMailProvider {
  private transporter: Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST ?? "smtp.mailtrap.io",
      port: Number(process.env.MAIL_PORT ?? 2525),
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
  }

  async sendMail(message: IMessage): Promise<void> {
    await this.transporter.sendMail({
      to: message.to,
      from: process.env.MAIL_FROM,
      subject: message.subject,
      html: message.body,
    });
  }
}
