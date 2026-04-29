import { Router, type Request, type Response } from "express";
import { Prisma } from "@prisma/client";
import prisma from "../db.js";
import { hashPassword } from "../password-hash.js";
import { normalizeEmail } from "../normalize-email.js";
import { USER_PUBLIC_OPEN_SELECT } from "../user-public.js";
import { MIN_PASSWORD_LENGTH } from "../constants.js";

type UserBody = {
  name?: string;
  email?: string;
  password?: string;
};

const router = Router();

// GET /users
router.get("/", async (_req: Request, res: Response) => {
  const users = await prisma.user.findMany({
    select: USER_PUBLIC_OPEN_SELECT,
    orderBy: { createdAt: "desc" },
  });
  res.json(users);
});

// GET /users/:id
router.get("/:id", async (req: Request<{ id: string }>, res: Response) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "Invalid user id" });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: USER_PUBLIC_OPEN_SELECT,
  });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  return res.json(user);
});

// POST /users
router.post("/", async (req: Request<{}, {}, UserBody>, res: Response) => {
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
      data: { name, email, passwordHash },
      select: USER_PUBLIC_OPEN_SELECT,
    });
    return res.status(201).json(user);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return res.status(409).json({ error: "a user with this email already exists" });
    }
    return res.status(500).json({ error: "failed to create user" });
  }
});

// PATCH /users/:id
router.patch("/:id", async (req: Request<{ id: string }, {}, UserBody>, res: Response) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "Invalid user id" });
  }

  const name = req.body.name?.trim();
  const email = typeof req.body.email === "string" ? normalizeEmail(req.body.email) : undefined;

  if (!name && !email) {
    return res.status(400).json({ error: "At least one field is required" });
  }

  try {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { ...(name ? { name } : {}), ...(email ? { email } : {}) },
      select: USER_PUBLIC_OPEN_SELECT,
    });

    return res.json(user);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return res.status(409).json({ error: "a user with this email already exists" });
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return res.status(404).json({ error: "User not found" });
    }
    return res.status(500).json({ error: "failed to update user" });
  }
});

// DELETE /users/:id
router.delete("/:id", async (req: Request<{ id: string }>, res: Response) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "Invalid user id" });
  }

  try {
    await prisma.user.delete({ where: { id: userId } });
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return res.status(404).json({ error: "User not found" });
    }
    return res.status(500).json({ error: "failed to delete user" });
  }
  return res.status(204).send();
});

export default router;
