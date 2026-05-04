import { type Request, type Response, Router } from "express";
import { Prisma } from "@prisma/client";
import prisma from "../db.js";
import { hashPassword } from "../password-hash.js";
import { normalizeEmail } from "../normalize-email.js";
import { USER_PUBLIC_OPEN_SELECT, USER_PUBLIC_RATING_STATS_SELECT } from "../user-public.js";
import { MIN_PASSWORD_LENGTH } from "../constants.js";

const MAX_REVIEW_BODY_LENGTH = 8000;

type UserBody = {
  name?: string;
  email?: string;
  password?: string;
};

type ReviewPostBody = {
  raterId?: unknown;
  rating?: unknown;
  body?: unknown;
};

const router = Router();

const PUBLIC_USER_WITH_STATS_SELECT = {
  ...USER_PUBLIC_OPEN_SELECT,
  ratingStats: { select: USER_PUBLIC_RATING_STATS_SELECT },
} as const;

// GET /users
router.get("/", async (_req: Request, res: Response) => {
  const users = await prisma.user.findMany({
    select: PUBLIC_USER_WITH_STATS_SELECT,
    orderBy: { createdAt: "desc" },
  });
  res.json(users);
});

// POST /users/:id/reviews — rating 1–10 plus optional text; one row per (raterId, rateeId).
router.post(
  "/:id/reviews",
  async (req: Request<{ id: string }, {}, ReviewPostBody>, res: Response) => {
    const rateeId = Number(req.params.id);
    const raterIdRaw = req.body?.raterId;
    const raterId =
      typeof raterIdRaw === "number" && Number.isInteger(raterIdRaw)
        ? raterIdRaw
        : typeof raterIdRaw === "string" && /^\d+$/.test(raterIdRaw.trim())
          ? Number(raterIdRaw.trim())
          : NaN;

    if (!Number.isInteger(rateeId) || rateeId <= 0) {
      return res.status(400).json({ error: "Invalid users id" });
    }
    if (!Number.isInteger(raterId) || raterId <= 0) {
      return res.status(400).json({ error: "raterId is required" });
    }
    if (raterId === rateeId) {
      return res.status(400).json({ error: "Cannot review yourself" });
    }

    const ratingRaw = req.body?.rating;
    const rating =
      typeof ratingRaw === "number" && Number.isInteger(ratingRaw)
        ? ratingRaw
        : typeof ratingRaw === "string" && /^\d+$/.test(ratingRaw.trim())
          ? Number(ratingRaw.trim())
          : NaN;
    if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
      return res.status(400).json({ error: "rating must be an integer between 1 and 10" });
    }

    let bodyTrimmed: string | null = null;
    const rawBody = req.body?.body;
    if (rawBody === undefined || rawBody === null || rawBody === "") {
      bodyTrimmed = null;
    } else if (typeof rawBody === "string") {
      bodyTrimmed = rawBody.trim();
      if (bodyTrimmed.length > MAX_REVIEW_BODY_LENGTH) {
        return res
          .status(400)
          .json({ error: `Review text must be at most ${MAX_REVIEW_BODY_LENGTH} characters` });
      }
      if (bodyTrimmed === "") bodyTrimmed = null;
    } else {
      return res.status(400).json({ error: "body must be a string or omitted" });
    }

    try {
      const snapshot = await prisma.$transaction(async (tx) => {
        await tx.user.findUniqueOrThrow({ where: { id: rateeId } });
        await tx.user.findUniqueOrThrow({ where: { id: raterId } });

        const existing = await tx.userReview.findUnique({
          where: { raterId_rateeId: { raterId, rateeId } },
        });

        const prevRating = existing?.rating ?? 0;
        const isNewPair = !existing;
        const deltaSum = rating - prevRating;
        const deltaCount = isNewPair ? 1 : 0;

        const review = await tx.userReview.upsert({
          where: { raterId_rateeId: { raterId, rateeId } },
          create: {
            raterId,
            rateeId,
            rating,
            body: bodyTrimmed,
          },
          update: {
            rating,
            body: bodyTrimmed,
          },
        });

        await tx.userRatingStats.upsert({
          where: { userId: rateeId },
          create: {
            userId: rateeId,
            ratingCount: 1,
            ratingSum: rating,
          },
          update: {
            ...(deltaCount ? { ratingCount: { increment: deltaCount } } : {}),
            ratingSum: { increment: deltaSum },
          },
        });

        const stats = await tx.userRatingStats.findUniqueOrThrow({
          where: { userId: rateeId },
          select: USER_PUBLIC_RATING_STATS_SELECT,
        });

        return { review, ratingStats: stats };
      });

      return res.status(200).json(snapshot);
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return res.status(404).json({ error: "User not found" });
      }
      return res.status(500).json({ error: "failed to save review" });
    }
  },
);

// GET /users/:id/reviews — received text reviews with rater display name (public).
router.get("/:id/reviews", async (req: Request<{ id: string }>, res: Response) => {
  const rateeId = Number(req.params.id);
  if (!Number.isInteger(rateeId) || rateeId <= 0) {
    return res.status(400).json({ error: "Invalid users id" });
  }

  const ratee = await prisma.user.findUnique({
    where: { id: rateeId },
    select: { id: true },
  });
  if (!ratee) {
    return res.status(404).json({ error: "User not found" });
  }

  const reviews = await prisma.userReview.findMany({
    where: { rateeId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      rating: true,
      body: true,
      createdAt: true,
      updatedAt: true,
      rater: { select: { id: true, name: true } },
    },
  });

  return res.json(reviews);
});

// GET /users/:id
router.get("/:id", async (req: Request<{ id: string }>, res: Response) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "Invalid users id" });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: PUBLIC_USER_WITH_STATS_SELECT,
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
      select: PUBLIC_USER_WITH_STATS_SELECT,
    });
    return res.status(201).json(user);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return res.status(409).json({ error: "a users with this email already exists" });
    }
    return res.status(500).json({ error: "failed to create users" });
  }
});

// PATCH /users/:id
router.patch("/:id", async (req: Request<{ id: string }, {}, UserBody>, res: Response) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "Invalid users id" });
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
      select: PUBLIC_USER_WITH_STATS_SELECT,
    });

    return res.json(user);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return res.status(409).json({ error: "a users with this email already exists" });
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return res.status(404).json({ error: "User not found" });
    }
    return res.status(500).json({ error: "failed to update users" });
  }
});

// DELETE /users/:id
router.delete("/:id", async (req: Request<{ id: string }>, res: Response) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "Invalid users id" });
  }

  try {
    await prisma.user.delete({ where: { id: userId } });
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return res.status(404).json({ error: "User not found" });
    }
    return res.status(500).json({ error: "failed to delete users" });
  }
  return res.status(204).send();
});

export default router;
