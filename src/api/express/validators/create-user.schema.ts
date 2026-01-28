import { z } from "zod";
import { UserRole } from "../../../entities/user";

export const createUserSchema = z.object({
  name: z
    .string("Tipo de dado inválido")
    .min(3, "Nome muito curto, mínimo de 3 caracteres")
    .max(24, "Nome muito grande, máximo 24 caracteres"),
  email: z.email("Email inválido!"),
  passwordHash: z.string("Tipo de dado inválido").min(3, "Senha muito curta"),
  role: z.enum([UserRole.USER, UserRole.ADMIN]),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
