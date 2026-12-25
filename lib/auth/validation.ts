import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email.").max(254));

export const signupSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(60, "Name is too long."),
  email,
  password: z.string().min(8, "Password must be at least 8 characters.").max(128, "Password is too long."),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password.").max(128, "Password is too long."),
});
