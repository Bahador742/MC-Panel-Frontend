import z from "zod";
import { emailSchema, passwordSchema, usernameSchema } from "./shared";

export const addUserSchema = z.object({
  username: usernameSchema,
  email: emailSchema,
  password: passwordSchema,
  permissions: z.array(z.string()).optional(),
  isAdmin: z.boolean().optional().default(false),
});

export const editUserSchema = addUserSchema.extend({
  itsMe: z.boolean().optional(),
  password: passwordSchema.optional(),
});

export type AddUserDTo = z.infer<typeof addUserSchema>;
export type EditUserDTo = z.infer<typeof editUserSchema>;
