import z from "zod";
import { UserRole } from "../../../entities/user";

export const updateUserSchema = z.object({
  name: z
    .string("Tipo de dado inválido")
    .min(3, "Nome muito curto, mínimo de 3 caracteres")
    .max(24, "Nome muito grande, máximo 24 caracteres")
    .optional(),
  email: z.email("Email inválido!").optional(),
  role: z.enum(UserRole).optional(),
});

export type UpdateUserSchema = z.infer<typeof updateUserSchema>;
