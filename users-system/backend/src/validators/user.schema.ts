import { z } from "zod";

export const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  full_name: z.string().min(1),
  role: z.enum(["admin", "user"]).default("user"),
});

export const updateUserSchema = z
  .object({
    email: z.string().email().optional(),
    password: z.string().min(6).optional(),
    full_name: z.string().min(1).optional(),
    role: z.enum(["admin", "user"]).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });

export const verifySchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
