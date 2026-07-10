import type { Request, Response, NextFunction } from "express";
import {
  createUserSchema,
  updateUserSchema,
  verifySchema,
} from "../validators/user.schema.js";
import * as usersService from "../services/users.service.js";

function paramId(req: Request): string {
  const id = req.params.id;
  return Array.isArray(id) ? id[0]! : id!;
}

export async function listUsers(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = await usersService.listUsers();
    res.json({ data });
  } catch (err) {
    next(err);
  }
}

export async function getUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const user = await usersService.getUserById(paramId(req));
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ data: user });
  } catch (err) {
    next(err);
  }
}

export async function createUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = createUserSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }

    const user = await usersService.createUser(parsed.data);
    res.status(201).json({ data: user });
  } catch (err: unknown) {
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      (err as { code: string }).code === "23505"
    ) {
      res.status(409).json({ error: "Email already exists" });
      return;
    }
    next(err);
  }
}

export async function updateUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = updateUserSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }

    const user = await usersService.updateUser(paramId(req), parsed.data);
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ data: user });
  } catch (err: unknown) {
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      (err as { code: string }).code === "23505"
    ) {
      res.status(409).json({ error: "Email already exists" });
      return;
    }
    next(err);
  }
}

export async function deleteUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const deleted = await usersService.deleteUser(paramId(req));
    if (!deleted) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function verifyUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = verifySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }

    const user = await usersService.verifyCredentials(
      parsed.data.email,
      parsed.data.password,
    );

    if (!user) {
      res.status(401).json({ ok: false, error: "Invalid email or password" });
      return;
    }

    res.json({ ok: true, user });
  } catch (err) {
    next(err);
  }
}
