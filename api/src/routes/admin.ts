import { type Request, type Response, Router } from "express";
import { Prisma } from "@prisma/client";
import prisma from "../db.js";
import { hashPassword } from "../password-hash.js";
import { normalizeEmail } from "../normalize-email.js";
import { USER_PUBLIC_SELECT } from "../user-public.js";
import { MIN_PASSWORD_LENGTH } from "../constants.js";

type CreateUserBody = {
  name?: string;
  email?: string;
  password?: string;
};

type ChangePasswordBody = {
  password?: string;
};

type UpdateUserBody = {
  name?: string;
  email?: string;
};

const router = Router();

// GET /admin/users
router.get("/users", async (_req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: USER_PUBLIC_SELECT,
      orderBy: { createdAt: "desc" },
    });

    return res.json(users);
  } catch {
    return res.status(500).json({ error: "failed to load users" });
  }
});

// GET /admin/users/:id
router.get("/users/:id", async (req: Request<{ id: string }>, res: Response) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "invalid users id" });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: USER_PUBLIC_SELECT,
    });

    if (!user) {
      return res.status(404).json({ error: "users not found" });
    }

    return res.json(user);
  } catch {
    return res.status(500).json({ error: "failed to load users" });
  }
});

// POST /admin/users
router.post("/users", async (req: Request<{}, {}, CreateUserBody>, res: Response) => {
  const name = req.body.name?.trim();
  const email = typeof req.body.email === "string" ? normalizeEmail(req.body.email) : "";
  const password = req.body.password;

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }
  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    return res.status(400).json({
      error: `password is required and must be at least ${MIN_PASSWORD_LENGTH} characters`,
    });
  }

  try {
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
      select: USER_PUBLIC_SELECT,
    });

    return res.status(201).json(user);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return res.status(409).json({ error: "a users with this email already exists" });
    }
    return res.status(500).json({ error: "failed to create users" });
  }
});

// POST /admin/users/:id/revoke-sessions
router.post("/users/:id/revoke-sessions", async (req: Request<{ id: string }>, res: Response) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "invalid users id" });
  }

  try {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { sessionVersion: { increment: 1 } },
      select: USER_PUBLIC_SELECT,
    });

    return res.json(user);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return res.status(404).json({ error: "users not found" });
    }
    return res.status(500).json({ error: "failed to revoke sessions" });
  }
});

// PATCH /admin/users/:id
router.patch(
  "/users/:id",
  async (req: Request<{ id: string }, {}, UpdateUserBody>, res: Response) => {
    const userId = Number(req.params.id);
    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({ error: "invalid users id" });
    }

    const name = req.body.name?.trim();
    const email = typeof req.body.email === "string" ? normalizeEmail(req.body.email) : undefined;

    if (!name && !email) {
      return res.status(400).json({ error: "at least one of name or email is required" });
    }

    try {
      const user = await prisma.user.update({
        where: { id: userId },
        data: { ...(name ? { name } : {}), ...(email ? { email } : {}) },
        select: USER_PUBLIC_SELECT,
      });

      return res.json(user);
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        return res.status(409).json({ error: "a users with this email already exists" });
      }
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return res.status(404).json({ error: "users not found" });
      }
      return res.status(500).json({ error: "failed to update users" });
    }
  },
);

// PATCH /admin/users/:id/password
router.patch(
  "/users/:id/password",
  async (req: Request<{ id: string }, {}, ChangePasswordBody>, res: Response) => {
    const userId = Number(req.params.id);
    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({ error: "invalid users id" });
    }

    const password = req.body.password;
    if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({
        error: `password must be at least ${MIN_PASSWORD_LENGTH} characters`,
      });
    }

    try {
      const passwordHash = await hashPassword(password);
      const user = await prisma.user.update({
        where: { id: userId },
        data: { passwordHash },
        select: USER_PUBLIC_SELECT,
      });

      return res.json(user);
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return res.status(404).json({ error: "users not found" });
      }
      return res.status(500).json({ error: "failed to change password" });
    }
  },
);

export default router;
