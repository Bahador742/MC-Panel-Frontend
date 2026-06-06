import z from "zod";

export const loginSchema = z.object({
    username: z.string().min(3,"Username length must be at least 3 !"),
    password: z.string().min(8,"Password length must be at least 8 !")
});

export type loginDTO = z.infer<typeof loginSchema>