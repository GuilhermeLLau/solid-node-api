import { z } from "zod";

export const updateUserParamsSchema = z.object({
  id: z.uuid(),
});

export type UpdateUserParamsSchema = z.infer<typeof updateUserParamsSchema>;
