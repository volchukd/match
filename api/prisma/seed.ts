import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/password-hash.js";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString: databaseUrl });
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await hashPassword("changeme");

  await prisma.user.createMany({
    data: [
      { name: "Alice", email: "alice@example.com", passwordHash },
      { name: "Bob", email: "bob@example.com", passwordHash },
      { name: "Charlie", email: "charlie@example.com", passwordHash },
    ],
    skipDuplicates: true,
  });

  console.log("Seed complete.");
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
