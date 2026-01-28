import { IMessage } from "../mail.provider.interface";

interface WelcomeUserTemplateProps {
  name: string;
  email: string;
}

export function welcomeUserTemplate({
  name,
  email,
}: WelcomeUserTemplateProps): IMessage {
  return {
    to: email,
    subject: "Bem-vindo!",
    body: `
      <p>Olá <strong>${name}</strong>,</p>
      <p>Seja bem-vindo à nossa plataforma!</p>
    `,
  };
}
