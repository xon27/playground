import type { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { signToken } from "../services/auth.service.js";
import {
  UsersApiError,
  verifyWithUsersSystem,
} from "../services/usersClient.js";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }

    const user = await verifyWithUsersSystem(
      parsed.data.email,
      parsed.data.password,
    );
    const token = signToken(user);

    res.json({
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          full_name: user.full_name,
          role: user.role,
        },
      },
    });
  } catch (err) {
    if (err instanceof UsersApiError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    next(err);
  }
}

export function me(req: Request, res: Response) {
  res.json({ data: req.user });
}
