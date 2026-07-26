import z from "zod";

export const passwordSchema = z
  .string("Password is required")
  .min(8, "Password must be at least 8 characters!");

export const emailSchema = z
  .string("Email is required")
  .email("Email format is wrong");

export const usernameSchema = z
  .string("Username is required")
  .min(3, "Username must be at least 3 characters!");
