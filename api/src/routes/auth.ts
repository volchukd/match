import { Router, type Request, type Response } from "express";
import prisma from "../db.js";
import { normalizeEmail } from "../normalize-email.js";
import { verifyPassword } from "../password-hash.js";

type LoginBody = {
  email?: string;
  password?: string;
};

const router = Router();

// POST /auth/login
router.post("/login", async (req: Request<object, object, LoginBody>, res: Response) => {
  const email = typeof req.body?.email === "string" ? normalizeEmail(req.body.email) : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  if (!email || password.length === 0) {
    return res.status(400).json({ error: "email and password are required" });
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  return res.json({
    id: String(user.id),
    email: user.email,
    name: user.name,
    sessionVersion: user.sessionVersion,
  });
});

export default router;
