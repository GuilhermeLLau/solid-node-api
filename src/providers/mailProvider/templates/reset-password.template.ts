type resetPasswordTemplateProps = {
  name: string;
  email: string;
  token: string;
};

export function resetPasswordTemplate({
  name,
  email,
  token,
}: resetPasswordTemplateProps) {
  const link = `${process.env.FRONT_URL}/reset-password?token=${token}`;

  return {
    to: email,
    subject: "Redefinição de senha",
    body: `
      <p>Olá ${name},</p>
      <p>Clique no link abaixo para redefinir sua senha:</p>
      <a href="${link}">Redefinir senha</a>
      <p>Esse link expira em 2 horas.</p>
    `,
  };
}
