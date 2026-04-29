import type { NextFunction, Request, Response } from "express";

/**
 * Validates the `Authorization: Bearer <ADMIN_API_KEY>` header.
 * Set `ADMIN_API_KEY` in both the API and frontend environments.
 * Without it, admin routes are open to anyone who knows the URL.
 */
export function requireAdminKey(req: Request, res: Response, next: NextFunction): void {
  const key = process.env.ADMIN_API_KEY;
  if (!key) {
    res.status(503).json({ error: "Admin API key not configured on server" });
    return;
  }

  const header = req.headers.authorization ?? "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || token !== key) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  next();
}
