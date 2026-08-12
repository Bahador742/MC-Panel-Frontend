import { z } from "zod";
import { emailSchema, passwordSchema, usernameSchema } from "./shared";

export const signInSchema = z.object({
  username: usernameSchema,
  password: passwordSchema,
});

export const resetPassSchema = z.object({
  email: emailSchema.optional(),
  newPass: passwordSchema,
  code: z
    .string("Verification code is required!")
    .length(6, "Verification code must be 6 characters long"),
  signIn: z.boolean().optional(),
});

export const changePassSchema = resetPassSchema
  .extend({
    confirmNewPass: passwordSchema,
  })
  .refine((data) => data.newPass === data.confirmNewPass, {
    message: "Passwords do not match",
    path: ["confirmNewPass"],
  });

export type SignInDto = z.infer<typeof signInSchema>;
export type ResetPassDto = z.infer<typeof resetPassSchema>;
export type ChangePassDto = z.infer<typeof changePassSchema>;
