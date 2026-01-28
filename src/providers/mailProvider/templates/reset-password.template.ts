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
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4; padding:24px;">
  <tr>
    <td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:8px;">
        <tr>
          <td style="padding:32px; font-family:Arial, Helvetica, sans-serif; color:#333333;">
            
            <h2 style="margin-top:0; color:#111111;">
              Redefinição de senha
            </h2>

            <p style="font-size:14px; line-height:1.6;">
              Olá <strong>${name}</strong>,
            </p>

            <p style="font-size:14px; line-height:1.6;">
              Recebemos uma solicitação para redefinir sua senha.
              Clique no botão abaixo para continuar:
            </p>
            <p>${token}</p>
            <div style="margin:32px 0; text-align:center;">
              <a
                href="${link}"
                style="
                  background-color:#4f46e5;
                  color:#ffffff;
                  text-decoration:none;
                  padding:12px 24px;
                  border-radius:6px;
                  font-weight:bold;
                  display:inline-block;
                "
              >
                Redefinir senha
              </a>
            </div>

            <p style="font-size:13px; color:#555555; line-height:1.6;">
              Este link expira em <strong>2 horas</strong>.
            </p>

            <p style="font-size:12px; color:#888888; margin-top:24px;">
              Se você não solicitou a redefinição de senha, pode ignorar este email com segurança.
            </p>

          </td>
        </tr>
      </table>

      <p style="font-size:11px; color:#999999; margin-top:16px; font-family:Arial;">
        © ${new Date().getFullYear()} Solid_MVC_API
      </p>
    </td>
  </tr>
</table>
`,
  };
}
